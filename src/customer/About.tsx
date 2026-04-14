import Layout from "@/components/Layout";
import { Helmet } from "react-helmet-async";

export default function About() {
    return (
        <>
            <Helmet>
                <title>About - Loan Matrix</title>
            </Helmet>
            <Layout>
                <div className="max-w-4xl mx-auto py-12 px-4">
                    <h1 className="text-3xl font-bold mb-4">About Credit Duard</h1>
                    <p className="text-muted-foreground mb-4">
                        Loan Matrix helps consumers and institutions understand loan risk using AI-driven insights.
                    </p>
                </div>
            </Layout>
        </>
    );
}
