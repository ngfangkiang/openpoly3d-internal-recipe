// Asset: harbor_container_ship | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sculpted maritime hull with bulbous bow, open-pillar 3-sided glazed wheelhouse,
// stacked corrugated ISO containers, articulated deck crane, spinning radar & propeller.

export const meta = {
    id: 'harbor_container_ship',
    name: 'Harbor Container Ship',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_carrier', 'articulated_crane'],
    sceneTags: ['ship', 'vessel', 'container_ship', 'harbor', 'port', 'maritime', 'cargo'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'maritime_navy', options: ['maritime_navy', 'maersk_azure', 'arctic_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 8.4, min: 7.0, max: 9.8, step: 0.7 },
        containerTiers: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasDeckCrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Maritime Line', values: { colorway: 'maritime_navy', accentColor: '', hullLength: 8.4, containerTiers: 2, hasDeckCrane: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Feeder Vessel', values: { colorway: 'maersk_azure', accentColor: '', hullLength: 7.0, containerTiers: 1, hasDeckCrane: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Panamax Max Load', values: { colorway: 'maritime_navy', accentColor: '', hullLength: 9.8, containerTiers: 3, hasDeckCrane: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Harbor Run', values: { colorway: 'arctic_crimson', accentColor: '#00E5FF', hullLength: 8.4, containerTiers: 2, hasDeckCrane: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Azure Express Stack', values: { colorway: 'maersk_azure', accentColor: '#FF9E2C', hullLength: 9.1, containerTiers: 3, hasDeckCrane: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['port_gantry_crane', 'harbor_tugboat', 'cargo_shipping_container', 'port_lighthouse_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, makeTaperedTube, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['maritime_navy', 'maersk_azure', 'arctic_crimson'], 'maritime_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 7.0, 9.8, 8.4);
    const containerTiers = clampInt(options.containerTiers, 1, 3, 2);
    const hasDeckCrane = options.hasDeckCrane !== undefined ? Boolean(options.hasDeckCrane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, containerTiers, hasDeckCrane, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        maritime_navy: {
            hullUpper: '#243B55', hullLower: '#A63434', deck: '#485460',
            superStruct: '#EEF3F7', funnel: '#D4A24C', crane: '#E07A2F',
            beacon: '#FF9E2C', code: 'OP-840'
        },
        maersk_azure: {
            hullUpper: '#3B8EC2', hullLower: '#9E3232', deck: '#4B5866',
            superStruct: '#F2F6FA', funnel: '#2F6FD6', crane: '#D4A24C',
            beacon: '#00E5FF', code: 'AZ-520'
        },
        arctic_crimson: {
            hullUpper: '#A8323E', hullLower: '#2B313A', deck: '#424A54',
            superStruct: '#F0F4F8', funnel: '#C93B4B', crane: '#D4A24C',
            beacon: '#00E5FF', code: 'AR-901'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.maritime_navy;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beam: 2.36 * S,
        halfBeam: 1.18 * S,
        keelY: 0.04 * S,
        waterlineY: 0.62 * S,
        deckY: 1.24 * S,
        forecastleY: 1.54 * S,
        bridgeZ: -hullLength * 0.30 * S,
        bridgeW: 1.76 * S,
        bridgeD: 1.28 * S,
        bridgeBaseY: 1.24 * S,
        wheelhouseY: 2.52 * S,
        wheelhouseH: 0.56 * S,
        rProp: 0.24 * S,
        rMast: 0.038 * S,
        rBollard: 0.048 * S,
        cLen: Math.min(1.88, (hullLength - 4.0) * 0.43) * S,
        cW: 0.78 * S,
        cH: 0.62 * S,
        containerTiers,
        hasDeckCrane: hasDeckCrane ? 1 : 0
    });

    const matHullUpper = makeMat('mat_hull_upper', 'primary_surface', {
        color: pal.hullUpper, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.35, microKind: 'panel_lines'
    });
    const matHullLower = makeMat('mat_hull_lower', 'secondary_trim', {
        color: pal.hullLower, roughness: 0.56, metalness: 0.06, weathering: 'subtle'
    });
    const matBootStripe = makeMat('mat_boot_stripe', 'secondary_trim', {
        color: '#EEF5FB', roughness: 0.42, metalness: 0.04
    });
    const matDeck = makeMat('mat_main_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.80, metalness: 0.06, microKind: 'panel_lines'
    });
    const matSuper = makeMat('mat_superstructure', 'primary_surface', {
        color: pal.superStruct, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.25
    });
    const matFunnel = makeMat('mat_funnel_paint', 'cloth_accent', {
        color: pal.funnel, roughness: 0.40, metalness: 0.10
    });
    const matCrane = makeMat('mat_crane_paint', 'cloth_accent', {
        color: pal.crane, roughness: 0.38, metalness: 0.16
    });
    const matDarkIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: '#343B44', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSteel = makeMat('mat_bright_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_prop_bronze', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_hull_rubber', 'secondary_trim', {
        color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLifeboat = makeMat('mat_lifeboat_orange', 'cloth_accent', {
        color: '#E65C2E', roughness: 0.32, metalness: 0.06
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.14,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matBeacon = makeMat('mat_nav_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matPortLight = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF3B4B', roughness: 0.12, metalness: 0.04,
        emissive: '#FF3B4B', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FF3B4B', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B4B', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matStbdLight = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#2ECC71', roughness: 0.12, metalness: 0.04,
        emissive: '#2ECC71', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#2ECC71', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2ECC71', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_cabin_glow', 'emissive_core', {
        color: '#FFE6B0', roughness: 0.18, metalness: 0.04,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.10,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.10,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const containerPalette = ['#C93B4B', '#2F6FD6', '#E07A2F', '#2E8B78', '#D4A24C', '#5C6BC0'];
    const matContainers = containerPalette.map((hex, i) => makeMat(`mat_cargo_box_${i}`, 'primary_surface', {
        color: hex, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines'
    }));

    const matHullDecal = makeCanvasDecal('mat_hull_nameplate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(238,245,251,0.95)';
        ctx.fillRect(14, h * 0.18, w - 28, h * 0.08);
        ctx.fillRect(14, h * 0.74, w - 28, h * 0.08);
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`OP3D LINE  ${pal.code}`, w * 0.5, h * 0.5, w - 40);
    }, { width: 512, height: 128, roughness: 0.44, metalness: 0.05 });

    const matCargoDecal = makeCanvasDecal('mat_cargo_stencils', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,255,255,0.88)';
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('MARITIME', 36, h * 0.42, w * 0.66);
        ctx.font = 'bold 34px monospace';
        ctx.fillText('ISO 40FT · 22G1', 36, h * 0.72, w * 0.66);
        ctx.fillStyle = '#FFBE0B';
        ctx.fillRect(w - 110, 32, 74, h - 64);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.05 });

    const matRadarScreen = makeCanvasDecal('mat_bridge_radar_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0B1E2D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        const cx = w * 0.34;
        const cy = h * 0.5;
        for (const r of [24, 52, 80]) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(0,229,255,0.28)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, 80, -0.7, -0.1);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#9BEFFF';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('HDG 042', w * 0.60, h * 0.36, w * 0.36);
        ctx.fillText('SPD 18K', w * 0.60, h * 0.64, w * 0.36);
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.14, metalness: 0.05,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.1 : 0.45,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.1
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.maritime_navy;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_hull_upper) matByName.mat_hull_upper.color.set(p.hullUpper);
        if (matByName.mat_hull_lower) matByName.mat_hull_lower.color.set(p.hullLower);
        if (matByName.mat_main_deck) matByName.mat_main_deck.color.set(p.deck);
        if (matByName.mat_superstructure) matByName.mat_superstructure.color.set(p.superStruct);
        if (matByName.mat_funnel_paint) matByName.mat_funnel_paint.color.set(p.funnel);
        if (matByName.mat_crane_paint) matByName.mat_crane_paint.color.set(p.crane);
        if (matByName.mat_nav_beacon) {
            matByName.mat_nav_beacon.color.set(bx);
            setDayEmissive(matByName.mat_nav_beacon, bx, 0.30);
            setNightEmissive(matByName.mat_nav_beacon, bx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-8, 8] }
    }));

    // ---- 1. Sculpted Two-Tone Maritime Hull (Lofted Lower + Upper Freeboard) ----
    const makeHullSlice = (halfW, botY, topY, bilgeRatio) => [
        [0, botY],
        [halfW * bilgeRatio, botY],
        [halfW * (bilgeRatio + 0.18), botY + (topY - botY) * 0.28],
        [halfW, botY + (topY - botY) * 0.72],
        [halfW * 1.02, topY],
        [0, topY],
        [-halfW * 1.02, topY],
        [-halfW, botY + (topY - botY) * 0.72],
        [-halfW * (bilgeRatio + 0.18), botY + (topY - botY) * 0.28],
        [-halfW * bilgeRatio, botY]
    ];

    const zStations = [
        -L.halfL,
        -L.halfL * 0.86,
        -L.halfL * 0.62,
        0,
        L.halfL * 0.56,
        L.halfL * 0.78,
        L.halfL * 0.92,
        L.halfL
    ];
    const hullPath = zStations.map((z) => [0, 0, z]);
    const wFactors = [0.76, 0.94, 1.0, 1.0, 0.98, 0.74, 0.34, 0.06];
    const bilgeFactors = [0.68, 0.78, 0.80, 0.80, 0.78, 0.60, 0.35, 0.22];

    const lowerStations = zStations.map((_, i) => ({
        t: i / (zStations.length - 1),
        profile: makeHullSlice(L.halfBeam * wFactors[i], L.keelY, L.waterlineY, bilgeFactors[i])
    }));
    const lowerHullGeo = makeLoftSurface(hullPath, lowerStations, {
        tubularSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], closed: true
    });
    const lowerHullMesh = markNamedPart(makeMesh('hull_lower_body', lowerHullGeo, matHullLower));
    chassisPivot.add(lowerHullMesh);
    lowerHullGeo.dispose();

    const upperStations = zStations.map((_, i) => {
        const bowFlare = i >= 5 ? (i === 7 ? 0.10 : 1.08) : 1.0;
        const deckRise = i >= 6 ? 0.14 * S : 0;
        return {
            t: i / (zStations.length - 1),
            profile: makeHullSlice(L.halfBeam * wFactors[i] * bowFlare, L.waterlineY - 0.02 * S, L.deckY + deckRise, 0.92)
        };
    });
    const upperHullGeo = makeLoftSurface(hullPath, upperStations, {
        tubularSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], closed: true
    });
    const upperHullMesh = markNamedPart(makeMesh('hull_upper_body', upperHullGeo, matHullUpper));
    chassisPivot.add(upperHullMesh);
    upperHullGeo.dispose();

    // Waterline boot-top stripe
    const stripeStations = zStations.map((_, i) => ({
        t: i / (zStations.length - 1),
        profile: makeHullSlice(L.halfBeam * wFactors[i] * 1.015, L.waterlineY - 0.045 * S, L.waterlineY + 0.045 * S, 0.95)
    }));
    const stripeGeo = makeLoftSurface(hullPath, stripeStations, {
        tubularSeg: 22, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], closed: true
    });
    chassisPivot.add(makeMesh('hull_waterline_stripe', stripeGeo, matBootStripe));
    stripeGeo.dispose();

    // Bulbous bow (watertight lathe)
    const bulbGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0.02 * S], [0.24 * S, 0.22 * S], [0.20 * S, 0.48 * S], [0.11 * S, 0.62 * S], [0, 0.68 * S]
    ], 12);
    bulbGeo.rotateX(Math.PI * 0.5);
    const bulbBow = markNamedPart(makeMesh('bulbous_bow', bulbGeo, matHullLower));
    bulbBow.position.set(0, L.keelY + 0.24 * S, L.halfL - 0.16 * S);
    chassisPivot.add(bulbBow);
    bulbGeo.dispose();

    // Main cargo deck plate & forecastle deck
    const mainDeck = makeMesh('main_cargo_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.92, 0.08 * S, L.length * 0.72, 0.02 * S, 2, 2.5)), matDeck);
    mainDeck.position.set(0, L.deckY + 0.02 * S, -L.halfL * 0.06);
    const foreDeck = makeMesh('forecastle_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.62, 0.26 * S, L.length * 0.16, 0.03 * S, 2, 2.4, 0.86)), matDeck);
    foreDeck.position.set(0, L.deckY + 0.14 * S, L.halfL * 0.72);
    const bowBulwark = makeMesh('bow_bulwark_crest', makeRoundedBox(L.beam * 0.44, 0.24 * S, 0.34 * S, 0.03 * S, 2, 2.4, 0.72), matHullUpper);
    bowBulwark.position.set(0, L.forecastleY + 0.04 * S, L.halfL * 0.85);
    chassisPivot.add(mainDeck, foreDeck, bowBulwark);

    // Side rub rails, rubber harbor fenders & hull livery decals
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubRail = makeMesh(`hull_rub_rail_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, L.length * 0.66, 0.02 * S, 2, 2.5), matRubber);
        rubRail.position.set(sgn * (L.halfBeam + 0.02 * S), L.deckY - 0.10 * S, -L.halfL * 0.04);
        chassisPivot.add(rubRail);

        for (let fi = 0; fi < 3; fi++) {
            const fz = (-0.42 + fi * 0.42) * L.halfL;
            const fender = makeMesh(`hull_fender_${tag}_${fi}`, makeRoundedBox(0.09 * S, 0.26 * S, 0.14 * S, 0.03 * S, 2, 2.4), matRubber);
            fender.position.set(sgn * (L.halfBeam + 0.03 * S), L.waterlineY + 0.28 * S, fz);
            chassisPivot.add(fender);
        }

        // Bow anchor & hawsepipe
        const hawse = makeMesh(`bow_hawsepipe_${tag}`, makeRecessedPanel(0.08 * S, 0.18 * S, 0.20 * S, 0.03 * S, 0.04 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDarkIron);
        hawse.position.set(sgn * (L.halfBeam * 0.68), L.deckY - 0.08 * S, L.halfL * 0.78);
        const anchorFluke = makeMesh(`bow_anchor_${tag}`, makeRoundedBox(0.06 * S, 0.24 * S, 0.16 * S, 0.015 * S, 2, 2.4), matDarkIron);
        anchorFluke.position.set(sgn * (L.halfBeam * 0.72), L.deckY - 0.12 * S, L.halfL * 0.78);
        chassisPivot.add(hawse, anchorFluke);

        // Forecastle bollards
        const bollardGeo = makeLatheProfile([[0, 0], [L.rBollard * 1.35, 0], [L.rBollard, 0.03 * S], [L.rBollard, 0.15 * S], [L.rBollard * 1.25, 0.17 * S], [0, 0.18 * S]], 10);
        const bollardF = makeMesh(`fore_bollard_${tag}`, bollardGeo, matDarkIron);
        bollardF.position.set(sgn * (L.halfBeam * 0.46), L.forecastleY - 0.02 * S, L.halfL * 0.73);
        const bollardA = makeMesh(`aft_bollard_${tag}`, bollardGeo, matDarkIron);
        bollardA.position.set(sgn * (L.halfBeam * 0.68), L.deckY + 0.04 * S, -L.halfL * 0.88);
        chassisPivot.add(bollardF, bollardA);
        bollardGeo.dispose();

        // Hull shipping line nameplate decal
        const plaqueHost = makeMesh(`hull_nameplate_backing_${tag}`, makeRoundedBox(0.04 * S, 0.34 * S, 1.56 * S, 0.01 * S, 1, 2.5), matHullUpper);
        plaqueHost.position.set(sgn * (L.halfBeam + 0.005 * S), L.waterlineY + 0.34 * S, L.halfL * 0.20);
        chassisPivot.add(plaqueHost);
        mountSurfaceDecal(`hull_livery_decal_${tag}`, plaqueHost, matHullDecal, [1.44 * S, 0.30 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
        });
    }

    // Forecastle anchor windlass & bow mast
    const windlass = makeMesh('fore_anchor_windlass', makeRoundedBox(0.68 * S, 0.22 * S, 0.28 * S, 0.03 * S, 2, 2.5), matDarkIron);
    windlass.position.set(0, L.forecastleY + 0.08 * S, L.halfL * 0.72);
    const bowMastGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.035 * S, 0.88 * S], [0, 0.90 * S]], 10);
    const bowMast = makeMesh('bow_signal_mast', bowMastGeo, matSteel);
    bowMast.position.set(0, L.forecastleY + 0.06 * S, L.halfL * 0.82);
    const bowLamp = makeMesh('bow_nav_lamp', makeRoundedBox(0.10 * S, 0.12 * S, 0.10 * S, 0.03 * S, 2, 2.4), matBeacon, false);
    bowLamp.position.set(0, L.forecastleY + 0.96 * S, L.halfL * 0.82);
    chassisPivot.add(windlass, bowMast, bowLamp);
    bowMastGeo.dispose();

    // ---- 2. Stern Skeg, Articulated Rudder & Spinning Bronze Propeller ----
    const skeg = makeMesh('stern_keel_skeg', makeRoundedBox(0.24 * S, 0.44 * S, 0.95 * S, 0.04 * S, 2, 2.5), matHullLower);
    skeg.position.set(0, L.keelY + 0.20 * S, -L.halfL + 0.62 * S);
    chassisPivot.add(skeg);

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.keelY + 0.28 * S, -L.halfL + 0.16 * S], {
        role: 'rudder_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderBlade = makeMesh('rudder_blade', makeRoundedBox(0.08 * S, 0.42 * S, 0.34 * S, 0.02 * S, 2, 2.5), matHullLower);
    rudderBlade.position.set(0, 0, -0.10 * S);
    rudderPivot.add(rudderBlade);

    const propShaft = makeMesh('propeller_shaft', makeTaperedTube([[0, L.keelY + 0.24 * S, -L.halfL + 0.72 * S], [0, L.keelY + 0.24 * S, -L.halfL + 0.34 * S]], 0.055 * S, 6, 8), matSteel);
    chassisPivot.add(propShaft);

    const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', chassisPivot, [0, L.keelY + 0.24 * S, -L.halfL + 0.36 * S], {
        role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'z' }
    }));
    const propHubGeo = makeLatheProfile([[0, -0.08 * S], [0.075 * S, -0.06 * S], [0.065 * S, 0.07 * S], [0, 0.11 * S]], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    propPivot.add(makeMesh('propeller_hub', propHubGeo, matBronze));
    propHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.11 * S, L.rProp * 0.92, 0.028 * S, 0.012 * S, 2, 2.4, 1.35);
    for (let bi = 0; bi < 4; bi++) {
        const ang = (bi * Math.PI) * 0.5;
        const bladeHolder = makeOffsetGroup(propPivot, `prop_blade_holder_${bi}`, { rot: [0, 0, ang] });
        const bladeMesh = makeMesh(`propeller_blade_${bi}`, bladeGeo, matBronze);
        bladeMesh.position.set(0, L.rProp * 0.52, 0);
        bladeMesh.rotation.y = 0.42;
        bladeHolder.add(bladeMesh);
    }
    bladeGeo.dispose();

    // ---- 3. Aft Accommodation Tower, Open-Pillar 3-Sided Glazed Wheelhouse & Funnel ----
    const deckTierSpecs = [
        { y: L.bridgeBaseY + 0.24 * S, w: L.bridgeW, h: 0.48 * S, d: L.bridgeD },
        { y: L.bridgeBaseY + 0.68 * S, w: L.bridgeW * 0.92, h: 0.44 * S, d: L.bridgeD * 0.88 },
        { y: L.bridgeBaseY + 1.08 * S, w: L.bridgeW * 0.84, h: 0.40 * S, d: L.bridgeD * 0.78 }
    ];
    deckTierSpecs.forEach((t, idx) => {
        const block = markNamedPart(makeMesh(`superstructure_deck_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(t.w, t.h, t.d, 0.04 * S, 2, 2.5)), matSuper));
        block.position.set(0, t.y, L.bridgeZ);
        chassisPivot.add(block);

        // Cabin porthole bands front & rear
        for (const zDir of [-1, 1]) {
            const pBand = makeMesh(`cabin_portholes_${idx}_${zDir > 0 ? 'f' : 'r'}`, makeRoundedBox(t.w * 0.68, 0.11 * S, 0.04 * S, 0.012 * S, 1, 2.6), matCabinGlow, false);
            pBand.position.set(0, t.y + 0.03 * S, L.bridgeZ + zDir * (t.d * 0.5 + 0.008 * S));
            chassisPivot.add(pBand);
        }
    });

    // Bridge wings extending full beam for harbor docking visibility
    const bridgeWingSlab = markNamedPart(makeMesh('bridge_wings_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 1.06, 0.12 * S, 0.62 * S, 0.025 * S, 2, 2.5)), matSuper));
    bridgeWingSlab.position.set(0, L.wheelhouseY - 0.04 * S, L.bridgeZ + 0.12 * S);
    chassisPivot.add(bridgeWingSlab);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingRail = makeMesh(`bridge_wing_rail_${tag}`, makeRoundedBox(0.38 * S, 0.18 * S, 0.54 * S, 0.02 * S, 2, 2.5), matSuper);
        wingRail.position.set(sgn * (L.beam * 0.46), L.wheelhouseY + 0.08 * S, L.bridgeZ + 0.12 * S);
        const navLight = makeMesh(`bridge_nav_light_${tag}`, makeRoundedBox(0.10 * S, 0.10 * S, 0.12 * S, 0.025 * S, 2, 2.4), sgn > 0 ? matPortLight : matStbdLight, false);
        navLight.position.set(sgn * (L.beam * 0.54), L.wheelhouseY + 0.18 * S, L.bridgeZ + 0.36 * S);
        chassisPivot.add(wingRail, navLight);
    }

    // Open-pillar 3-sided glazed wheelhouse (aoOccluder = false)
    const whW = L.bridgeW * 0.78;
    const whD = 0.76 * S;
    const whZ = L.bridgeZ + 0.10 * S;
    const whRoofY = L.wheelhouseY + L.wheelhouseH;

    const whBackWall = makeMesh('wheelhouse_rear_wall', makeRoundedBox(whW, L.wheelhouseH, 0.10 * S, 0.02 * S, 2, 2.5), matSuper);
    whBackWall.position.set(0, L.wheelhouseY + L.wheelhouseH * 0.5, whZ - whD * 0.5 + 0.05 * S);
    const whLowerCoaming = makeMesh('wheelhouse_lower_coaming', makeRoundedBox(whW, 0.16 * S, whD, 0.02 * S, 2, 2.5), matSuper);
    whLowerCoaming.position.set(0, L.wheelhouseY + 0.08 * S, whZ);
    const whRoof = markNamedPart(makeMesh('wheelhouse_roof', bakeConvexEdgeHighlight(makeRoundedBox(whW * 1.12, 0.11 * S, whD * 1.18, 0.025 * S, 2, 2.5)), matSuper));
    whRoof.position.set(0, whRoofY + 0.04 * S, whZ + 0.04 * S);
    chassisPivot.add(whBackWall, whLowerCoaming, whRoof);

    // Corner mullions + 3-sided panoramic bridge glazing
    const pillarPositions = [
        [-whW * 0.47, whZ + whD * 0.46],
        [whW * 0.47, whZ + whD * 0.46],
        [-whW * 0.18, whZ + whD * 0.47],
        [whW * 0.18, whZ + whD * 0.47]
    ];
    pillarPositions.forEach(([px, pz], idx) => {
        const mullion = makeStrutBetween(
            `wheelhouse_pillar_${idx}`,
            [px, L.wheelhouseY + 0.14 * S, pz],
            [px, whRoofY + 0.02 * S, pz + 0.04 * S],
            0.026 * S, matDarkIron, { embed: 0.02 * S, parent: chassisPivot }
        );
        mullion.userData.aoOccluder = false;
    });

    const frontGlass = makeMesh('wheelhouse_glass_front', makeRoundedBox(whW * 0.94, L.wheelhouseH * 0.68, 0.028 * S, 0.006 * S, 1, 2.6), matGlass, false);
    frontGlass.position.set(0, L.wheelhouseY + 0.34 * S, whZ + whD * 0.47);
    frontGlass.rotation.x = -0.10;
    frontGlass.userData.aoOccluder = false;
    chassisPivot.add(frontGlass);

    for (const sgn of [-1, 1]) {
        const sideGlass = makeMesh(`wheelhouse_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, L.wheelhouseH * 0.68, whD * 0.82, 0.006 * S, 1, 2.6), matGlass, false);
        sideGlass.position.set(sgn * (whW * 0.48), L.wheelhouseY + 0.34 * S, whZ + 0.02 * S);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);
    }

    // Bridge interior helm console, radar display & ship wheel
    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(whW * 0.62, 0.24 * S, 0.22 * S, 0.02 * S, 2, 2.5), matDarkIron);
    helmConsole.position.set(0, L.wheelhouseY + 0.22 * S, whZ + whD * 0.24);
    helmConsole.userData.aoOccluder = false;
    const helmWheelGeo = new THREE.TorusGeometry(0.095 * S, 0.014 * S, 6, 12);
    const helmWheel = makeMesh('bridge_helm_wheel', helmWheelGeo, matBronze);
    helmWheel.position.set(0, L.wheelhouseY + 0.30 * S, whZ + whD * 0.11);
    helmWheel.rotation.x = 0.28;
    helmWheel.userData.aoOccluder = false;
    chassisPivot.add(helmConsole, helmWheel);
    helmWheelGeo.dispose();

    mountSurfaceDecal('bridge_radar_screen', helmConsole, matRadarScreen, [0.28 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.004 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    // Bridge Roof Radar Mast, Rigging Struts & Spinning Radar Scanner
    const mastBaseY = whRoofY + 0.08 * S;
    const mastTopY = mastBaseY + 0.92 * S;
    const mastZ = whZ - 0.06 * S;
    const mainMastGeo = makeLatheProfile([[0, 0], [L.rMast * 1.4, 0], [L.rMast, 0.92 * S], [0, 0.95 * S]], 10);
    const mainMast = markNamedPart(makeMesh('bridge_radar_mast', mainMastGeo, matSteel));
    mainMast.position.set(0, mastBaseY, mastZ);
    const mastCrossbar = makeMesh('mast_yardarm', makeRoundedBox(0.66 * S, 0.04 * S, 0.04 * S, 0.01 * S, 1, 2.5), matSteel);
    mastCrossbar.position.set(0, mastBaseY + 0.56 * S, mastZ);
    const mastBeacon = makeMesh('mast_top_beacon', makeRoundedBox(0.11 * S, 0.13 * S, 0.11 * S, 0.03 * S, 2, 2.4), matBeacon, false);
    mastBeacon.position.set(0, mastTopY + 0.04 * S, mastZ);
    chassisPivot.add(mainMast, mastCrossbar, mastBeacon);
    mainMastGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `mast_rigging_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.34 * S, mastBaseY, mastZ - 0.14 * S],
            [0, mastBaseY + 0.62 * S, mastZ],
            0.016 * S, matSteel, { embed: 0.025 * S, parent: chassisPivot }
        );
    }

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, mastBaseY + 0.74 * S, mastZ + 0.04 * S], {
        role: 'radar_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarPedestal = makeMesh('radar_pedestal', makeRoundedBox(0.12 * S, 0.10 * S, 0.12 * S, 0.02 * S, 1, 2.5), matSuper);
    const radarBar = makeMesh('radar_scanner_bar', makeRoundedBox(0.62 * S, 0.065 * S, 0.08 * S, 0.02 * S, 2, 2.4), matSuper);
    radarBar.position.set(0, 0.06 * S, 0);
    radarPivot.add(radarPedestal, radarBar);

    // Hero Asymmetry: Port-side Orange Lifeboat Davit + Starboard-offset Smokestack Funnel
    const funnelX = -0.34 * S;
    const funnelZ = L.bridgeZ - L.bridgeD * 0.34;
    const funnelBaseY = L.bridgeBaseY + 1.24 * S;
    const funnelBody = markNamedPart(makeMesh('smokestack_funnel', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.92 * S, 0.62 * S, 0.07 * S, 2, 2.4, 0.82)), matFunnel));
    funnelBody.position.set(funnelX, funnelBaseY + 0.42 * S, funnelZ);
    funnelBody.rotation.x = -0.14;
    const funnelCap = makeMesh('funnel_exhaust_cap', makeRoundedBox(0.40 * S, 0.16 * S, 0.54 * S, 0.04 * S, 2, 2.5), matDarkIron);
    funnelCap.position.set(funnelX, funnelBaseY + 0.88 * S, funnelZ - 0.06 * S);
    funnelCap.rotation.x = -0.14;
    chassisPivot.add(funnelBody, funnelCap);

    const pipeGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.22 * S], [0.052 * S, 0.22 * S], [0, 0.18 * S]], 10);
    for (const pxOff of [-0.10 * S, 0.10 * S]) {
        const pipe = makeMesh(`funnel_pipe_${pxOff > 0 ? 'l' : 'r'}`, pipeGeo, matDarkIron);
        pipe.position.set(funnelX + pxOff, funnelBaseY + 0.90 * S, funnelZ - 0.06 * S);
        chassisPivot.add(pipe);
    }
    pipeGeo.dispose();

    // Port-side Free-Fall / Davit Lifeboat (asymmetric focal accent)
    const lbX = L.bridgeW * 0.52;
    const lbY = L.bridgeBaseY + 0.82 * S;
    const lbZ = L.bridgeZ - 0.04 * S;
    const lifeboat = markNamedPart(makeMesh('port_lifeboat', makeRoundedBox(0.28 * S, 0.26 * S, 0.72 * S, 0.09 * S, 2, 2.3), matLifeboat));
    lifeboat.position.set(lbX, lbY, lbZ);
    chassisPivot.add(lifeboat);
    for (const dz of [-0.22 * S, 0.22 * S]) {
        makeStrutBetween(
            `lifeboat_davit_${dz > 0 ? 'f' : 'r'}`,
            [L.bridgeW * 0.40, lbY - 0.16 * S, lbZ + dz],
            [lbX, lbY + 0.04 * S, lbZ + dz],
            0.024 * S, matSteel, { embed: 0.025 * S, parent: chassisPivot }
        );
    }

    // ---- 4. Cargo Hold Hatch Coamings & Dynamic Corrugated ISO Container Stacks ----
    const bayZCenters = [
        L.bridgeZ + L.bridgeD * 0.5 + L.cLen * 0.62 + (hasDeckCrane ? 0.14 * S : 0.08 * S),
        L.halfL * 0.56 - L.cLen * 0.56
    ];
    const cargoDeckTopY = L.deckY + 0.14 * S;

    bayZCenters.forEach((bz, bayIdx) => {
        const hatch = makeMesh(`cargo_hatch_bay_${bayIdx}`, bakeConvexEdgeHighlight(makeRoundedBox(L.cW * 2.16, 0.14 * S, L.cLen * 1.06, 0.025 * S, 2, 2.5)), matDarkIron);
        hatch.position.set(0, L.deckY + 0.08 * S, bz);
        chassisPivot.add(hatch);

        for (let tier = 0; tier < L.containerTiers; tier++) {
            const cy = cargoDeckTopY + L.cH * 0.5 + tier * (L.cH + 0.012 * S);
            for (const colIdx of [0, 1]) {
                const sgn = colIdx === 0 ? 1 : -1;
                const cx = sgn * (L.cW * 0.53);
                const matIdx = (bayIdx * 3 + tier * 2 + colIdx) % matContainers.length;
                const jitterYaw = (rand() - 0.5) * 0.022;

                const boxMesh = markNamedPart(makeMesh(
                    `cargo_container_b${bayIdx}_t${tier}_c${colIdx}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(L.cW, L.cH, L.cLen, 0.024 * S, 2, 2.6)),
                    matContainers[matIdx]
                ));
                boxMesh.position.set(cx, cy, bz);
                boxMesh.rotation.y = jitterYaw;
                chassisPivot.add(boxMesh);

                // Side shipping stencil decals on outward-facing container walls
                mountSurfaceDecal(`cargo_decal_b${bayIdx}_t${tier}_c${colIdx}`, boxMesh, matCargoDecal, [L.cLen * 0.74, L.cH * 0.62], {
                    face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: boxMesh
                });
            }
        }
    });

    // ---- 5. Optional Articulated Deck Cargo Crane (hasDeckCrane structure knob) ----
    let craneBoomOffset = null;
    if (hasDeckCrane) {
        const craneZ = (bayZCenters[0] + bayZCenters[1]) * 0.5;
        const pedTopY = L.deckY + 0.82 * S;
        const pedGeo = makeLatheProfile([[0, 0], [0.28 * S, 0], [0.24 * S, 0.78 * S], [0.26 * S, 0.82 * S], [0, 0.82 * S]], 12);
        const cranePedestal = markNamedPart(makeMesh('deck_crane_pedestal', pedGeo, matCrane));
        cranePedestal.position.set(0, L.deckY + 0.02 * S, craneZ);
        chassisPivot.add(cranePedestal);
        pedGeo.dispose();

        const craneYawPivot = markNamedPart(mountPivotAtLocal('crane_yaw_pivot', chassisPivot, [0, pedTopY, craneZ], {
            role: 'crane_slew', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
        }));
        const craneHouse = makeMesh('crane_turret_house', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.54 * S, 0.62 * S, 0.05 * S, 2, 2.5)), matCrane);
        craneHouse.position.set(0, 0.26 * S, -0.04 * S);
        const craneCabGlass = makeMesh('crane_cab_window', makeRoundedBox(0.22 * S, 0.24 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlass, false);
        craneCabGlass.position.set(0.16 * S, 0.30 * S, 0.27 * S);
        craneYawPivot.add(craneHouse, craneCabGlass);

        const craneBoomPivot = markNamedPart(mountPivotAtLocal('crane_boom_pivot', craneYawPivot, [0, 0.42 * S, 0.20 * S], {
            role: 'crane_luff', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 10] }
        }));
        craneBoomOffset = makeOffsetGroup(craneBoomPivot, 'crane_boom_offset', { rot: [-0.46, 0, 0] });

        const boomLen = 2.05 * S;
        const boomArm = makeMesh('crane_boom_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, boomLen, 0.03 * S, 2, 2.5)), matCrane);
        boomArm.position.set(0, 0, boomLen * 0.5);
        const boomHead = makeMesh('crane_sheave_head', makeRoundedBox(0.26 * S, 0.28 * S, 0.26 * S, 0.03 * S, 2, 2.4), matDarkIron);
        boomHead.position.set(0, 0, boomLen);
        const hoistCable = makeStrutBetween('crane_hoist_cable', [0, -0.06 * S, boomLen], [0, -0.78 * S, boomLen + 0.34 * S], 0.018 * S, matSteel, { parent: craneBoomOffset });
        const hookBlock = makeMesh('crane_hook_block', makeRoundedBox(0.16 * S, 0.20 * S, 0.16 * S, 0.03 * S, 2, 2.4), matDarkIron);
        hookBlock.position.set(0, -0.82 * S, boomLen + 0.36 * S);
        craneBoomOffset.add(boomArm, boomHead, hoistCable, hookBlock);

        // Coupled hydraulic luffing piston (look_at_pair)
        buildTelescopingPiston(
            'crane_luff_piston',
            craneYawPivot, [0, 0.14 * S, 0.24 * S],
            craneBoomOffset, [0, -0.10 * S, 0.82 * S],
            [0.048 * S, 0.030 * S],
            { cylinder: matDarkIron, rod: matSteel },
            { embed: 0.025 * S, maxStrokeRatio: 1.9 }
        );

        addSocket('claw_tip', craneBoomOffset, [0, -0.94 * S, boomLen + 0.36 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.wheelhouseY + 0.06 * S, whZ - 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_deck_center', chassisPivot, [0, cargoDeckTopY + L.containerTiers * L.cH, (bayZCenters[0] + bayZCenters[1]) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_ship_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, (L.keelY + L.deckY) * 0.5, 0],
        halfExtents: [L.halfBeam, (L.deckY - L.keelY) * 0.52, L.halfL]
    });
    addCollider({
        name: 'col_bridge_tower', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, L.bridgeBaseY + 1.02 * S, L.bridgeZ],
        halfExtents: [L.bridgeW * 0.54, 1.04 * S, L.bridgeD * 0.54]
    });
    const stackH = L.containerTiers * L.cH;
    addCollider({
        name: 'col_cargo_stack', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, cargoDeckTopY + stackH * 0.5, (bayZCenters[0] + bayZCenters[1]) * 0.5],
        halfExtents: [L.cW * 1.08, stackH * 0.5, (bayZCenters[1] - bayZCenters[0] + L.cLen) * 0.5]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.length * 0.72).toFixed(4)),
            envelopeLength: Number(L.length.toFixed(4)),
            beamWidth: Number(L.beam.toFixed(4))
        }
    });
}