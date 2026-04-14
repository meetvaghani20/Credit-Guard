import Layout from "@/admin/components1/Layout";
import { Helmet } from "react-helmet-async";

export default function About() {
    return (
        <>
            <Helmet>
                <title>About - Loan Matrix</title>
            </Helmet>
            <Layout>
                <div className="max-w-4xl mx-auto py-12 px-4">
                    <h1 className="text-3xl font-bold mb-4">About Loan Matrix</h1>
                    <p className="text-muted-foreground mb-4">
                        Loan Matrix is dedicated to providing AI-powered tools for loan default prediction and risk
                        analysis. We combine machine learning and topic modeling to help lenders make data-driven
                        decisions.
                    </p>
                    <section className="mt-6">
                        <h2 className="text-xl font-semibold mb-2">Our Mission</h2>
                        <p className="text-muted-foreground">To empower financial institutions with accurate and actionable insights for smarter lending.</p>
                    </section>
                </div>
            </Layout>
        </>
    );
}
