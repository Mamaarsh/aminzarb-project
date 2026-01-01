/**
=========================================================
* Argon Dashboard 2 MUI - v3.0.1
=========================================================

* Product Page: https://www.creative-tim.com/product/argon-dashboard-material-ui
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// @mui material components
import Grid from "@mui/material/Grid";

// Argon Dashboard 2 MUI components
import ArgonBox from "components/ArgonBox";

// Argon Dashboard 2 MUI components
import MasterCard from "examples/Cards/MasterCard";
import DefaultInfoCard from "examples/Cards/InfoCards/DefaultInfoCard";

// Billing page components
import BaseLayout from "layouts/billing/components/BaseLayout";
import BillingInformation from "../components/BillingInformation/BillingInformation";
import { useContext, useEffect } from "react";
import { UserContext } from "context/userContext";
import { useParams } from "react-router-dom";
import Header from "../components/BillingInformation/Header";
import { Accordion, AccordionActions, AccordionDetails, AccordionSummary, Button, Typography } from "@mui/material";
import Icon from "@mui/material/Icon";


import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddTicet from "../components/res";

function TicetMassage() {
    const { id } = useParams();

    const { getOneTicet, oneData } = useContext(UserContext)
    useEffect(() => {
        getOneTicet(id)
    }, [])

    return (
        <BaseLayout stickyNavbar>
            <ArgonBox mt={4}>


                <ArgonBox mb={3}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} md={12}>
                            <Header user={oneData} />
                        </Grid>
                        <Grid item xs={12} md={12}>
                            <Accordion sx={{

                            }}>
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel1-content"
                                    id="panel1-header"
                                >
                                    <Typography component="span">
                                        پاسخ
                                        <Icon>
                                            edit
                                        </Icon>
                                    </Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <AddTicet ticetId="" userId="" />
                                </AccordionDetails>
                            </Accordion>

                        </Grid>
                        <Grid item xs={12} md={12}>
                            <BillingInformation data={oneData} />
                        </Grid>
                    </Grid>
                </ArgonBox>
            </ArgonBox>
        </BaseLayout>
    );
}

export default TicetMassage;
