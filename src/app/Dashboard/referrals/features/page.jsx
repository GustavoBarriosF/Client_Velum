"use client";
import PageContainer from "@/app/components/container/PageContainer";
import React from "react";
import Breadcrumb from "../../layout/shared/breadcrumb/Breadcrumb";

export default function Features() {
  return (
    <>
      <PageContainer
        title="Recursos"
        description="Recursos multimedia de la plataforma Veltrix Funding"
      >
        <Breadcrumb
          title="Recursos"
          subtitle="¿Estás listo para conquistar el próximo desafío de fondeo?."
        />
      </PageContainer>
    </>
  );
}
