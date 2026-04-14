import Layout from "@/admin/components1/Layout";
import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/admin/components1/ui/card";
import { Button } from "@/admin/components1/ui/button";

export default function Contact() {
    return (
        <>
            <Helmet>
                <title>Contact - Loan Matrix</title>
            </Helmet>
            <Layout>
                <div className="max-w-3xl mx-auto py-12 px-4">
                    <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
                    <p className="text-muted-foreground mb-6">If you need support or have questions, reach out to our team.</p>

                    <Card>
                        <CardContent>
                            <p className="mb-4">Email: <a href="loanmatrix90@gmail.com" className="text-primary hover:underline">loanmatrix90@gmail.com</a></p>
                            <p className="mb-4">Phone: <a href="tel:+91 90999 51160" className="text-primary hover:underline">+91 90999 51160</a></p>
                            <div className="mt-4">
                                <Button asChild>
                                    <a href="loanmatrix90@gmail.com">Email Support</a>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </Layout>
        </>
    );
}
