// Asset: parking_lot_tile | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m urban parking lot tile with flush Z seams, raised stall markings, wheel stops, storm drains, and optional EV pay kiosk & LED streetlamp.

export const meta = {
    id: 'parking_lot_tile',
    name: 'Modular Parking Lot Tile',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'parking_bay'],
    sceneTags: ['parking', 'city', 'lot', 'asphalt', 'modular', 'urban', 'road'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_asphalt', options: ['civic_asphalt', 'ev_green_hub', 'mall_concrete'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        stallCount: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        hasLampAndMeter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Civic Parking Bay', values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.16, stallCount: 2, hasLampAndMeter: true, nightMode: false } },
        compact_min: { label: 'Open Minimal Lot', values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.12, stallCount: 2, hasLampAndMeter: false, nightMode: false } },
        grand_max: { label: 'Mall 3-Bay Hub', values: { colorway: 'mall_concrete', accentColor: '', curbHeight: 0.22, stallCount: 3, hasLampAndMeter: true, nightMode: false } },
        night_or_state: { label: 'Night EV Charging', values: { colorway: 'ev_green_hub', accentColor: '#00E5FF', curbHeight: 0.18, stallCount: 2, hasLampAndMeter: true, nightMode: true } },
        alt_silhouette: { label: 'Bare 3-Bay Deck', values: { colorway: 'mall_concrete', accentColor: '#FF9E2C', curbHeight: 0.14, stallCount: 3, hasLampAndMeter: false, nightMode: false } }
    },
    relatedAssets: ['parking_barrier_gate', 'ev_charging_station', 'city_asphalt_road', 'compact_city_sedan'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_asphalt', 'ev_green_hub', 'mall_concrete'], 'civic_asphalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.22, 0.16);
    const stallCount = clampInt(options.stallCount, 2, 3, 2);
    const hasLampAndMeter = options.hasLampAndMeter !== undefined ? Boolean(options.hasLampAndMeter) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, stallCount, hasLampAndMeter, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_asphalt: {
            asphalt: '#2E333B', curb: '#8B929E', stripe: '#F4F5F7', hazard: '#F2C94C',
            kiosk: '#2F6FD6', metal: '#B8C4D0', darkMetal: '#3A414A', glow: '#FF9E2C', badge: '#2F6FD6'
        },
        ev_green_hub: {
            asphalt: '#262C34', curb: '#7A828E', stripe: '#E8F6EE', hazard: '#3B8C5A',
            kiosk: '#2E7D5B', metal: '#B8C4D0', darkMetal: '#333B44', glow: '#00E5FF', badge: '#2E7D5B'
        },
        mall_concrete: {
            asphalt: '#59606B', curb: '#A5ABB4', stripe: '#FFF6E5', hazard: '#E8A838',
            kiosk: '#C93B4B', metal: '#B8C4D0', darkMetal: '#434B56', glow: '#FF9E2C', badge: '#C93B4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_asphalt;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);

    const L = strictLayout({
        snap: 6.0,
        asphaltW: 5.10,
        asphaltCenterX: -0.45,
        sidewalkW: 0.90,
        sidewalkCenterX: 2.55,
        deckH: 0.18,
        curbH: curbHeight,
        swTopY: 0.18 + curbHeight,
        aisleLineX: -0.82,
        stallBackX: 2.02,
        wheelStopX: 1.66,
        bayLen: 6.0 / stallCount,
        poleH: 3.35,
        rBollard: 0.065,
        rPoleBase: 0.14
    });

    const matAsphalt = makeMat('mat_lot_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matCurb = makeMat('mat_lot_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.84, metalness: 0.04, microKind: 'stone'
    });
    const matStripe = makeMat('mat_lot_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matHazard = makeMat('mat_lot_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.56, metalness: 0.04
    });
    const matKiosk = makeMat('mat_lot_kiosk', 'primary_surface', {
        color: pal.kiosk, roughness: 0.42, metalness: 0.08
    });
    const matMetal = makeMat('mat_lot_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_lot_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_lot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalParkingMat = makeCanvasDecal('decal_parking_bay_p', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.badge;
        ctx.beginPath();
        ctx.roundRect(w * 0.14, h * 0.14, w * 0.72, h * 0.72, w * 0.12);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(w * 0.50)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(colorway === 'ev_green_hub' ? 'EV' : 'P', w * 0.5, h * 0.53, w * 0.62);
    }, { size: 512, roughness: 0.72, metalness: 0.02, polygonOffset: true });

    const decalArrowMat = makeCanvasDecal('decal_drive_arrow', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.10);
        ctx.lineTo(w * 0.80, h * 0.44);
        ctx.lineTo(w * 0.62, h * 0.44);
        ctx.lineTo(w * 0.62, h * 0.90);
        ctx.lineTo(w * 0.38, h * 0.90);
        ctx.lineTo(w * 0.38, h * 0.44);
        ctx.lineTo(w * 0.20, h * 0.44);
        ctx.closePath();
        ctx.fill();
    }, { size: 512, roughness: 0.76, metalness: 0.02, polygonOffset: true });

    const decalKioskUiMat = makeCanvasDecal('decal_kiosk_ui', (ctx, w, h) => {
        ctx.fillStyle = '#121A26';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.badge;
        ctx.fillRect(w * 0.06, h * 0.06, w * 0.88, h * 0.22);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(colorway === 'ev_green_hub' ? 'EV CHARGE' : 'PAY PARK', w * 0.5, h * 0.17, w * 0.82);
        ctx.fillStyle = '#00E5FF';
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.fillText('ZONE A', w * 0.5, h * 0.48, w * 0.80);
        ctx.fillStyle = '#9FB2C8';
        ctx.font = `${Math.round(w * 0.085)}px sans-serif`;
        ctx.fillText('TAP CARD TO START', w * 0.5, h * 0.68, w * 0.84);
        ctx.fillStyle = '#2A3647';
        ctx.fillRect(w * 0.16, h * 0.79, w * 0.68, h * 0.13);
        ctx.fillStyle = '#4ADE80';
        ctx.font = `bold ${Math.round(w * 0.08)}px sans-serif`;
        ctx.fillText('READY', w * 0.5, h * 0.855, w * 0.60);
    }, {
        size: 512, transparent: false, roughness: 0.16, metalness: 0.06,
        emissive: '#38BDF8', emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.25,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95
    });

    const decalSignMat = makeCanvasDecal('decal_sign_p', (ctx, w, h) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.badge;
        ctx.beginPath();
        ctx.roundRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84, w * 0.10);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(w * 0.54)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('P', w * 0.5, h * 0.53, w * 0.68);
    }, { size: 256, transparent: false, roughness: 0.36, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_asphalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lot_asphalt) matByName.mat_lot_asphalt.color.set(p.asphalt);
        if (matByName.mat_lot_curb) matByName.mat_lot_curb.color.set(p.curb);
        if (matByName.mat_lot_stripe) matByName.mat_lot_stripe.color.set(p.stripe);
        if (matByName.mat_lot_hazard) matByName.mat_lot_hazard.color.set(p.hazard);
        if (matByName.mat_lot_kiosk) matByName.mat_lot_kiosk.color.set(p.kiosk);
        if (matByName.mat_lot_dark_metal) matByName.mat_lot_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_lot_glow) {
            matByName.mat_lot_glow.color.set(g);
            setDayEmissive(matByName.mat_lot_glow, g, 0.22);
            setNightEmissive(matByName.mat_lot_glow, g, 1.55);
        }
    });

    // Primary modular deck & flush sidewalk island (flatAxes: ['z'] guarantees zero V-groove seams at z = ±3.0m)
    const lotDeck = markNamedPart(makeMesh(
        'lot_asphalt_deck',
        makeRoundedBox(L.asphaltW, L.deckH, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matAsphalt
    ));
    lotDeck.position.set(L.asphaltCenterX, L.deckH * 0.5, 0);
    animGroup.add(lotDeck);

    const sidewalk = markNamedPart(makeMesh(
        'lot_sidewalk_island',
        makeRoundedBox(L.sidewalkW, L.swTopY, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matCurb
    ));
    sidewalk.position.set(L.sidewalkCenterX, L.swTopY * 0.5, 0);
    animGroup.add(sidewalk);

    // Sidewalk paving slabs (stepped cleanly above sidewalk top for visual rhythm & top-down polish)
    const paverGeo = makeRoundedBox(L.sidewalkW - 0.14, 0.018, 1.76, 0.006, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const pz = -2.0 + i * 2.0;
        const paver = makeMesh(`lot_sidewalk_paver_${i + 1}`, paverGeo, matCurb);
        paver.position.set(L.sidewalkCenterX + 0.02, L.swTopY + 0.005, pz);
        animGroup.add(paver);
    }
    paverGeo.dispose();

    // Raised solid road markings (>= 0.015m proud, zero polygonOffset)
    const aisleLine = markNamedPart(makeMesh(
        'lot_aisle_boundary_line',
        makeRoundedBox(0.11, 0.018, L.snap - 0.04, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matStripe
    ));
    aisleLine.position.set(L.aisleLineX, L.deckH + 0.007, 0);
    animGroup.add(aisleLine);

    const driveEdgeLine = makeMesh(
        'lot_drive_edge_line',
        makeRoundedBox(0.10, 0.018, L.snap - 0.04, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matHazard
    );
    driveEdgeLine.position.set(-2.82, L.deckH + 0.007, 0);
    animGroup.add(driveEdgeLine);

    // Stall divider lines & precast concrete wheel stops
    const stallSpanX = L.stallBackX - L.aisleLineX;
    const stallCenterX = (L.aisleLineX + L.stallBackX) * 0.5;
    const stallLineGeo = makeRoundedBox(stallSpanX - 0.06, 0.018, 0.11, 0.004, 1, 2.6);
    for (let i = 0; i <= stallCount; i++) {
        let lz = -L.snap * 0.5 + i * L.bayLen;
        if (i === 0) lz += 0.075;
        if (i === stallCount) lz -= 0.075;
        const sLine = makeMesh(`lot_stall_line_${i + 1}`, stallLineGeo, matStripe);
        sLine.position.set(stallCenterX + 0.02, L.deckH + 0.007, lz);
        animGroup.add(sLine);
    }
    stallLineGeo.dispose();

    const stopLenZ = Math.min(1.65, L.bayLen * 0.62);
    const wheelStopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.13, stopLenZ, 0.024, { segments: 2, smoothness: 2.3, taper: 0.76 }));
    const stopBandGeo = makeRoundedBox(0.194, 0.138, 0.18, 0.016, { segments: 1, smoothness: 2.4, taper: 0.78 });
    for (let i = 0; i < stallCount; i++) {
        const cz = -L.snap * 0.5 + (i + 0.5) * L.bayLen;
        const stopMesh = markNamedPart(makeMesh(`lot_wheel_stop_${i + 1}`, wheelStopGeo, matCurb));
        stopMesh.position.set(L.wheelStopX, L.deckH + 0.055, cz);
        animGroup.add(stopMesh);

        for (const endSgn of [-1, 1]) {
            const band = makeMesh(`lot_wheel_stop_band_${i + 1}_${endSgn > 0 ? 'f' : 'b'}`, stopBandGeo, matHazard);
            band.position.set(L.wheelStopX, L.deckH + 0.057, cz + endSgn * (stopLenZ * 0.34));
            animGroup.add(band);
        }
    }
    wheelStopGeo.dispose();
    stopBandGeo.dispose();

    // Recessed cast-iron storm drains along curb gutter
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.48, 0.04, 0.036, 0.006, { upAxis: '+y' });
    for (const [idx, dz] of [-1.85, 1.85].entries()) {
        const drain = markNamedPart(makeMesh(`lot_storm_drain_${idx + 1}`, drainGeo, matDarkMetal));
        drain.position.set(1.92, L.deckH - 0.018, dz);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // Localized cat's-eye reflectors along aisle & curb lip
    const catEyeGeo = makeRoundedBox(0.085, 0.024, 0.085, 0.006, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const rz = -2.0 + i * 2.0;
        const ceAisle = makeMesh(`lot_cateye_aisle_${i + 1}`, catEyeGeo, matGlow, false);
        ceAisle.position.set(L.aisleLineX - 0.10, L.deckH + 0.010, rz);
        animGroup.add(ceAisle);

        const ceCurb = makeMesh(`lot_cateye_curb_${i + 1}`, catEyeGeo, matGlow, false);
        ceCurb.position.set(2.16, L.swTopY + 0.010, rz);
        animGroup.add(ceCurb);
    }
    catEyeGeo.dispose();

    // Ground stencils via mountSurfaceDecal on lotDeck (+Y face: +U=+X, +V=-Z)
    const firstBayZ = -L.snap * 0.5 + L.bayLen * 0.5;
    mountSurfaceDecal('decal_parking_stencil', lotDeck, decalParkingMat, [1.18, 1.18], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0.46 - L.asphaltCenterX, -firstBayZ]
    });
    mountSurfaceDecal('decal_drive_lane_arrow', lotDeck, decalArrowMat, [1.05, 1.85], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [-1.82 - L.asphaltCenterX, 0]
    });

    // Sidewalk safety bollards (always present for tactile urban silhouette)
    const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBollard * 1.45, 0], [L.rBollard * 1.45, 0.05],
        [L.rBollard, 0.07], [L.rBollard, 0.72], [L.rBollard * 0.85, 0.77], [0, 0.79]
    ], 12));
    const bollardRingGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.08, 0], [L.rBollard * 1.08, 0.07], [0, 0.07]
    ], 12);
    const bollardZs = hasLampAndMeter ? [-2.45, 2.45] : [-2.20, 0, 2.20];
    for (const [idx, bz] of bollardZs.entries()) {
        const bollard = markNamedPart(makeMesh(`lot_bollard_${idx + 1}`, bollardGeo, matDarkMetal));
        bollard.position.set(2.34, L.swTopY - 0.02, bz);
        animGroup.add(bollard);

        const bRing = makeMesh(`lot_bollard_ring_${idx + 1}`, bollardRingGeo, matHazard);
        bRing.position.set(2.34, L.swTopY + 0.54, bz);
        animGroup.add(bRing);
    }
    bollardGeo.dispose();
    bollardRingGeo.dispose();

    let kioskBody = null;
    if (hasLampAndMeter) {
        // Parking Pay Station / EV Charger Kiosk on sidewalk (-Z half)
        const kx = 2.58;
        const kz = -0.82;
        const kioskPlinth = markNamedPart(makeMesh(
            'lot_kiosk_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.44, 0.14, 0.56, 0.018, 1, 2.5)),
            matDarkMetal
        ));
        kioskPlinth.position.set(kx, L.swTopY + 0.05, kz);
        animGroup.add(kioskPlinth);

        kioskBody = markNamedPart(makeMesh(
            'lot_kiosk_cabinet',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36, 1.34, 0.46, 0.032, 2, 2.4)),
            matKiosk
        ));
        kioskBody.position.set(kx, L.swTopY + 0.77, kz);
        animGroup.add(kioskBody);

        const kioskCap = makeMesh(
            'lot_kiosk_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(0.44, 0.09, 0.50, 0.020, 1, 2.4)),
            matDarkMetal
        );
        kioskCap.position.set(kx - 0.03, L.swTopY + 1.46, kz);
        animGroup.add(kioskCap);

        const kioskStatusBar = makeMesh(
            'lot_kiosk_status_led',
            makeRoundedBox(0.05, 0.045, 0.34, 0.010, 1, 2.6),
            matGlow,
            false
        );
        kioskStatusBar.position.set(kx - 0.19, L.swTopY + 1.38, kz);
        animGroup.add(kioskStatusBar);

        const kioskScreenBezel = makeMesh(
            'lot_kiosk_screen_bezel',
            makeRecessedPanel(0.06, 0.44, 0.34, 0.035, 0.028, 0.008, { face: '-x' }),
            matDarkMetal
        );
        kioskScreenBezel.position.set(kx - 0.18, L.swTopY + 1.06, kz);
        animGroup.add(kioskScreenBezel);

        const kioskScreenBack = makeMesh(
            'lot_kiosk_screen_plate',
            makeRoundedBox(0.02, 0.36, 0.26, 0.004, 1, 2.6),
            matDarkMetal
        );
        kioskScreenBack.position.set(kx - 0.185, L.swTopY + 1.06, kz);
        animGroup.add(kioskScreenBack);

        mountSurfaceDecal('decal_kiosk_screen', kioskScreenBack, decalKioskUiMat, [0.24, 0.34], {
            face: '-x', surfaceOffset: 0.0045
        });

        const cardReader = makeMesh(
            'lot_kiosk_card_reader',
            makeRoundedBox(0.05, 0.16, 0.18, 0.010, 1, 2.5),
            matMetal
        );
        cardReader.position.set(kx - 0.19, L.swTopY + 0.72, kz + 0.06);
        animGroup.add(cardReader);

        const cableGeo = makeTaperedTube([
            [kx, L.swTopY + 0.92, kz + 0.22],
            [kx - 0.04, L.swTopY + 0.62, kz + 0.34],
            [kx - 0.02, L.swTopY + 0.42, kz + 0.28],
            [kx, L.swTopY + 0.72, kz + 0.22]
        ], 0.018, 12, 8);
        const kioskCable = makeMesh('lot_kiosk_charger_cable', cableGeo, matDarkMetal);
        animGroup.add(kioskCable);

        // Modern Cantilevered LED Streetlamp (+Z half)
        const lx = 2.60;
        const lz = 1.15;
        const lampBase = markNamedPart(makeMesh(
            'lot_lamp_base',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [L.rPoleBase * 1.25, 0], [L.rPoleBase * 1.25, 0.06],
                [L.rPoleBase, 0.10], [0.085, 0.42], [0.072, 0.46], [0, 0.46]
            ], 12)),
            matDarkMetal
        ));
        lampBase.position.set(lx, L.swTopY - 0.02, lz);
        animGroup.add(lampBase);

        const lampPole = markNamedPart(makeMesh(
            'lot_lamp_pole',
            makeLatheProfile([
                [0, 0], [0.072, 0], [0.052, L.poleH - 0.42], [0, L.poleH - 0.42]
            ], 10),
            matMetal
        ));
        lampPole.position.set(lx, L.swTopY + 0.40, lz);
        animGroup.add(lampPole);

        const armTopY = L.swTopY + L.poleH;
        const armGeo = makeTaperedTube([
            [lx, armTopY - 0.14, lz],
            [lx - 0.18, armTopY + 0.16, lz],
            [lx - 0.62, armTopY + 0.26, lz],
            [lx - 1.12, armTopY + 0.24, lz]
        ], [0.048, 0.042, 0.036, 0.032], 12, 8);
        const lampArm = markNamedPart(makeMesh('lot_lamp_arm', armGeo, matMetal));
        animGroup.add(lampArm);

        const lampHead = markNamedPart(makeMesh(
            'lot_lamp_luminaire',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.09, 0.26, 0.022, 2, 2.4)),
            matDarkMetal
        ));
        lampHead.position.set(lx - 1.28, armTopY + 0.24, lz);
        animGroup.add(lampHead);

        const lampLens = makeMesh(
            'lot_lamp_led_lens',
            makeRoundedBox(0.42, 0.024, 0.18, 0.008, 1, 2.6),
            matGlow,
            false
        );
        lampLens.position.set(lx - 1.28, armTopY + 0.192, lz);
        animGroup.add(lampLens);

        // Pole-mounted "P" Parking Sign
        const signBracket = makeMesh(
            'lot_sign_bracket',
            makeRoundedBox(0.22, 0.05, 0.06, 0.008, 1, 2.6),
            matDarkMetal
        );
        signBracket.position.set(lx - 0.12, L.swTopY + 2.18, lz);
        animGroup.add(signBracket);

        const signPlate = markNamedPart(makeMesh(
            'lot_sign_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.035, 0.46, 0.46, 0.012, 1, 2.5)),
            matMetal
        ));
        signPlate.position.set(lx - 0.22, L.swTopY + 2.18, lz);
        animGroup.add(signPlate);

        mountSurfaceDecal('decal_pole_parking_sign', signPlate, decalSignMat, [0.40, 0.40], {
            face: '-x', surfaceOffset: 0.0045
        });
    }

    // Standard modular road/tile sockets
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('tile_center', animGroup, [0, L.deckH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    // Analytical physics colliders
    addAutoCollider(lotDeck, { name: 'col_lot_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(sidewalk, { name: 'col_lot_sidewalk', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (kioskBody) {
        addAutoCollider(kioskBody, { name: 'col_lot_kiosk', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}