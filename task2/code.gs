/*
    VAULTOFCODES CAREER PORTAL
    GOOGLE APPS SCRIPT

    Google Sheet tab name:

    Opportunities


    Required columns:

    ID
    Title
    Type
    Department
    Location
    Mode
    Experience
    Duration
    Skills
    Description
    Deadline
    ApplyLink
    Status
    Featured
    CreatedAt
*/


const SHEET_NAME = "Opportunities";


/* =========================
   GET OPPORTUNITIES
========================= */

function doGet() {

    try {

        const spreadsheet =
            SpreadsheetApp
                .getActiveSpreadsheet();


        const sheet =
            spreadsheet
                .getSheetByName(
                    SHEET_NAME
                );


        if (!sheet) {

            return jsonOutput({

                status: "error",

                message:
                    `Sheet "${SHEET_NAME}" not found.`,

                data: []

            });

        }


        const values =
            sheet
                .getDataRange()
                .getDisplayValues();


        /*
            HEADER ONLY
        */

        if (
            values.length < 2
        ) {

            return jsonOutput({

                status: "success",

                data: []

            });

        }


        /*
            FIRST ROW = HEADERS
        */

        const headers =
            values[0]
                .map(
                    header =>
                        String(
                            header
                        ).trim()
                );


        /*
            CONVERT ROWS INTO OBJECTS
        */

        const data =
            values
                .slice(1)

                .filter(
                    row =>
                        row.some(
                            cell =>
                                String(
                                    cell
                                ).trim() !== ""
                        )
                )

                .map(
                    row => {

                        const item = {};


                        headers.forEach(
                            (
                                header,
                                index
                            ) => {

                                item[header] =
                                    row[index] ||
                                    "";

                            }
                        );


                        return item;

                    }
                );


        return jsonOutput({

            status: "success",

            data: data

        });

    }


    catch (error) {

        return jsonOutput({

            status: "error",

            message:
                error.toString(),

            data: []

        });

    }

}


/* =========================
   JSON RESPONSE
========================= */

function jsonOutput(object) {

    return ContentService

        .createTextOutput(
            JSON.stringify(
                object
            )
        )

        .setMimeType(
            ContentService
                .MimeType
                .JSON
        );

}