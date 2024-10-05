const { google } = require("googleapis");
const { v4: uuidv4 } = require("uuid");
const path =require('path')
const { Readable } = require('stream');
const credentialsPath = require("../secrets/pusthakale-service-acc-key.json");
const { default: slugify } = require("slugify");

const SCOPE = ["https://www.googleapis.com/auth/drive"];

async function authorize() {
  const jwtClient = new google.auth.JWT(
    credentialsPath.client_email,
    null,
    credentialsPath.private_key,
    SCOPE
  );
  await jwtClient.authorize();
  return jwtClient;
}

async function uploadImageToDrive(base64Data, folderName) {
  const authClient = await authorize();
  // Initialize the Drive API client
  const drive = google.drive({ version: "v3", auth: authClient });

  const folderId = await ensureFolderExists(folderName);
  if (!folderId) {
    console.error(`Failed to ensure folder '${folderName}' exists.`);
    return null;
  }

  // Decode base64 data
  const base64DataWithoutHeader = base64Data.replace(/^data:(image\/\w+|application\/pdf);base64,/, '');
  const fileData = Buffer.from(base64DataWithoutHeader, "base64");
  const fileStream = Readable.from([fileData]);
  const extension = folderName === "pusthakaleImages" ? ".jpg" : ".pdf";

  const fileName = uuidv4() + extension;

  // Determine MIME type based on file extension
  const mimeType = getMimeType(fileName);

  const fileMetadata = {
    name: fileName,
    mimeType: mimeType,
    parents: [folderId],
  };

  const media = {
    mimeType: fileMetadata.mimeType,
    body: fileStream,
  };

  try {
    const response = await drive.files.create({
      resource: fileMetadata,
      media: media,
      fields: 'id, webViewLink',
    });
    const fileId = response.data.id;
    const fileUrl ='https://drive.google.com/uc?id='+fileId
    await drive.permissions.create({
        fileId: fileId,
        requestBody: {
          role: 'reader',
          type: 'anyone'
        }
      });
    console.log("File uploaded successfully. Id:", fileId);
    return fileUrl;
  } catch (error) {
    console.error("Error uploading file:", error);
    return null;
  }
}

async function ensureFolderExists(folderName) {
  const authClient = await authorize();
  const drive = google.drive({ version: "v3", auth: authClient });

  try {
    // Check if the folder exists
    const folderId = await getFolderId(folderName);
    if (folderId) {
      console.log(`Folder '${folderName}' already exists with ID: ${folderId}`);
      return folderId;
    } else {
      // If the folder doesn't exist, create it
      const folderMetadata = {
        name: folderName,
        mimeType: "application/vnd.google-apps.folder",
      };
      const response = await drive.files.create({
        resource: folderMetadata,
        fields: "id",
      });
      const createdFolderId = response.data.id;
      console.log(`Folder '${folderName}' created with ID: ${createdFolderId}`);
      return createdFolderId;
    }
  } catch (error) {
    console.error("Error ensuring folder exists:", error);
    return null;
  }
}

async function getFolderId(folderName) {
  const authClient = await authorize();
  const drive = google.drive({ version: "v3", auth: authClient });

  try {
    const response = await drive.files.list({
      q: `mimeType='application/vnd.google-apps.folder' and name='${folderName}'`,
      fields: "files(id)",
    });
    if (response.data.files.length > 0) {
      return response.data.files[0].id;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error retrieving folder:", error);
    return null;
  }
}
function getMimeType(fileName) {
  const extension = path.extname(fileName).toLowerCase();
  if (extension === ".pdf") {
    return "application/pdf";
  } else {
    return "image/jpeg";
  }
}

const createSlug=(title)=>{
  const slugPart = slugify(title, { lower: true, strict: true });
  const timestamp = Date.now().toString(36); 
  const uniqueId = uuidv4(); 
  slug = `${slugPart}-${timestamp}-${uniqueId}`
  return slug
}

module.exports = { uploadImageToDrive,createSlug };
