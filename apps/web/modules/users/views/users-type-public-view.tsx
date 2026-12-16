"use client";

import { getBookerWrapperClasses } from "@calcom/features/bookings/Booker/utils/getBookerWrapperClasses";
import ServerTrans from "@calcom/lib/components/ServerTrans";
import { useLocale } from "@calcom/lib/hooks/useLocale";
import { BookerWebWrapper as Booker } from "@calcom/web/modules/bookings/components/BookerWebWrapper";
import BookingPageErrorBoundary from "@components/error/BookingPageErrorBoundary";
import type { inferSSRProps } from "@lib/types/inferSSRProps";
import type { getServerSideProps } from "@server/lib/[user]/[type]/getServerSideProps";
import type { EmbedProps } from "app/WithEmbedSSR";
import { useSearchParams } from "next/navigation";

export type PageProps = inferSSRProps<typeof getServerSideProps> & EmbedProps;

export const getMultipleDurationValue = (
  multipleDurationConfig: number[] | undefined,
  queryDuration: string | string[] | null | undefined,
  defaultValue: number
) => {
  if (!multipleDurationConfig) return null;
  if (multipleDurationConfig.includes(Number(queryDuration))) return Number(queryDuration);
  return defaultValue;
};

function Type({ slug, user, isEmbed, booking, isBrandingHidden, eventData, orgBannerUrl }: PageProps) {
  const { t } = useLocale();
  const searchParams = useSearchParams();

  return (
    <BookingPageErrorBoundary>
      {!isEmbed ? (
        <div className="ap-booking">
          <header className="ap-bar">
            <a href="https://aditya.pandya.co" className="ap-me">
              <svg viewBox="-20 -20 40 40" width="36" height="36" fill="#fa4720" aria-hidden="true">
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                  <path key={angle} d="M-2-2-5-19H5L2-2Z" transform={`rotate(${angle})`} />
                ))}
                <circle r="4" />
              </svg>
              <span>Aditya Pandya</span>
            </a>
            <a href="https://aditya.pandya.co" className="ap-back">
              {t("portfolio_booking_back")}
            </a>
          </header>
          <div className="ap-hero">
            <h1>
              <ServerTrans t={t} i18nKey="portfolio_booking_title" components={[<em key="talk" />]} />
            </h1>
          </div>
          <main className="ap-stage">
            <Booker
              username={user}
              eventSlug={slug}
              bookingData={booking}
              hideBranding={isBrandingHidden}
              eventData={eventData}
              entity={{ ...eventData.entity, eventTypeId: eventData?.id }}
              durationConfig={eventData.metadata?.multipleDuration}
              orgBannerUrl={orgBannerUrl}
              duration={getMultipleDurationValue(
                eventData.metadata?.multipleDuration,
                searchParams?.get("duration"),
                eventData.length
              )}
            />
          </main>
        </div>
      ) : (
        <main className={getBookerWrapperClasses({ isEmbed: true })}>
          <Booker
            username={user}
            eventSlug={slug}
            bookingData={booking}
            hideBranding={isBrandingHidden}
            eventData={eventData}
            entity={{ ...eventData.entity, eventTypeId: eventData?.id }}
            durationConfig={eventData.metadata?.multipleDuration}
            orgBannerUrl={orgBannerUrl}
            duration={getMultipleDurationValue(
              eventData.metadata?.multipleDuration,
              searchParams?.get("duration"),
              eventData.length
            )}
          />
        </main>
      )}
    </BookingPageErrorBoundary>
  );
}

export default Type;
