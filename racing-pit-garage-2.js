// Asset: racing_pit_garage | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Dual-bay motorsport pit garage with cantilevered canopy, Paddock Club balcony, and asymmetric Race Control tower.
// Architecture: 16D_world_landmark (static_diorama) with hollow illuminated bays, 512px motorsport decals, and pit equipment.

export const meta = {
    id: 'racing_pit_garage',
    name: 'Racing Pit Garage',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'world_landmark', 'night_windows', 'equippable_sockets'],
    sceneTags: ['racing', 'pit_garage', 'motorsport', 'garage', 'paddock', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'scuderia_red', options: ['scuderia_red', 'apex_cyan', 'silver_arrows'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayWidth: { type: 'number', group: 'proportion', default: 10.2, min: 9.0, max: 11.4, step: 0.6 },
        hasControlTower: { type: 'boolean', group: 'structure', default: true },
        hasPitEquipment: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Scuderia Hero Pit',
            values: { colorway: 'scuderia_red', accentColor: '', bayWidth: 10.2, hasControlTower: true, hasPitEquipment: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Trackside Bay',
            values: { colorway: 'silver_arrows', accentColor: '', bayWidth: 9.0, hasControlTower: false, hasPitEquipment: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Endurance Paddock',
            values: { colorway: 'scuderia_red', accentColor: '', bayWidth: 11.4, hasControlTower: true, hasPitEquipment: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Endurance Pit',
            values: { colorway: 'apex_cyan', accentColor: '#00E5FF', bayWidth: 10.2, hasControlTower: true, hasPitEquipment: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Works Garage',
            values: { colorway: 'silver_arrows', accentColor: '#FF9E2C', bayWidth: 10.8, hasControlTower: false, hasPitEquipment: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['formula_race_car', 'pit_lane_track_straight', 'motorsport_tire_rack', 'race_start_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['scuderia_red', 'apex_cyan', 'silver_arrows'], 'scuderia_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayWidth = clamp(options.bayWidth, 9.0, 11.4, 10.2);
    const hasControlTower = options.hasControlTower !== undefined ? Boolean(options.hasControlTower) : true;
    const hasPitEquipment = options.hasPitEquipment !== undefined ? Boolean(options.hasPitEquipment) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, bayWidth, hasControlTower, hasPitEquipment, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        scuderia_red: { livery: '#C93B4B', stripe: '#EEF2F6', concrete: '#7A828E', trim: '#262B33', glow: '#FF9E2C' },
        apex_cyan: { livery: '#2272A8', stripe: '#E4F3FA', concrete: '#6E7784', trim: '#1F252E', glow: '#00E5FF' },
        silver_arrows: { livery: '#9BA8B4', stripe: '#22C5A8', concrete: '#707882', trim: '#242930', glow: '#38F2C6' }
    };
    const pal = PALETTES[colorway] || PALETTES.scuderia_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bldgW = bayWidth * S;
    const bldgD = 5.4 * S;
    const apronH = 0.24 * S;
    const bayH = 3.35 * S;
    const slabH = 0.34 * S;
    const upperH = 2.65 * S;
    const roofSlabH = 0.28 * S;
    const bayBaseY = apronH;
    const deck2Y = bayBaseY + bayH + slabH;
    const roofTopY = deck2Y + upperH + roofSlabH;
    const pierW = 0.56 * S;
    const bayClearW = (bldgW - pierW * 3) * 0.5;
    const bayCenterX = (pierW + bayClearW) * 0.5;

    const L = strictLayout({
        S,
        apronW: (bayWidth + 2.2) * S,
        apronH,
        apronD: 8.2 * S,
        bldgW,
        bldgD,
        bldgZ: -0.95 * S,
        bayBaseY,
        bayH,
        slabH,
        deck2Y,
        upperH,
        roofSlabH,
        roofTopY,
        pierW,
        bayClearW,
        bayCenterX,
        canopyProj: 1.55 * S,
        towerW: 2.75 * S,
        towerH: 2.45 * S,
        towerD: 2.85 * S,
        hasControlTower,
        hasPitEquipment
    });

    const matAsphalt = makeMat('mat_pit_asphalt', 'stone_mineral', { color: '#2E333B', roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matConcrete = makeMat('mat_pit_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.84, metalness: 0.02, microKind: 'stone' });
    const matLivery = makeMat('mat_pit_livery', 'primary_surface', {
        color: pal.livery, roughness: 0.36, metalness: 0.14, microKind: 'panel_lines',
        clearcoat: 0.35, clearcoatRoughness: 0.22
    });
    const matStripe = makeMat('mat_pit_stripe', 'primary_surface', { color: pal.stripe, roughness: 0.58, metalness: 0.04 });
    const matTrim = makeMat('mat_pit_trim', 'secondary_trim', { color: pal.trim, roughness: 0.48, metalness: 0.18, microKind: 'carbon_weave' });
    const matSteel = makeMat('mat_pit_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matRubber = makeMat('mat_pit_rubber', 'secondary_trim', { color: '#1E2228', roughness: 0.82, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_pit_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_pit_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.scuderia_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pit_livery) matByName.mat_pit_livery.color.set(p.livery);
        if (matByName.mat_pit_stripe) matByName.mat_pit_stripe.color.set(p.stripe);
        if (matByName.mat_pit_concrete) matByName.mat_pit_concrete.color.set(p.concrete);
        if (matByName.mat_pit_trim) matByName.mat_pit_trim.color.set(p.trim);
        if (matByName.mat_pit_glow) {
            matByName.mat_pit_glow.color.set(g);
            setDayEmissive(matByName.mat_pit_glow, g, 0.28);
            setNightEmissive(matByName.mat_pit_glow, g, 1.55);
        }
    });

    // 1. Pit Lane Apron Plinth & Kerb Blocks
    const plinth = markNamedPart(makeMesh('pit_apron_plinth', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.06 * S, 2, 2.5), matAsphalt));
    plinth.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(plinth);

    const kerbCount = 8;
    const kerbW = (L.apronW - 0.6 * S) / kerbCount;
    const kerbGeo = makeRoundedBox(kerbW - 0.04 * S, 0.09 * S, 0.34 * S, 0.02 * S, 1, 2.5);
    for (let ki = 0; ki < kerbCount; ki++) {
        const kx = -(L.apronW - 0.6 * S) * 0.5 + (ki + 0.5) * kerbW;
        const kerb = makeMesh(`pit_kerb_${ki + 1}`, kerbGeo, ki % 2 === 0 ? matLivery : matStripe);
        kerb.position.set(kx, L.apronH + 0.03 * S, L.apronD * 0.5 - 0.28 * S);
        animGroup.add(kerb);
    }
    kerbGeo.dispose();

    // Pit box alignment stripes on front apron (raised 18mm to avoid coplanar z-fighting)
    const boxLineGeo = makeRoundedBox(0.14 * S, 0.024 * S, 1.95 * S, 0.008 * S, 1, 2.6);
    for (const [li, lx] of [[1, -L.bayCenterX - L.bayClearW * 0.42], [2, -L.bayCenterX + L.bayClearW * 0.42], [3, L.bayCenterX - L.bayClearW * 0.42], [4, L.bayCenterX + L.bayClearW * 0.42]]) {
        const line = makeMesh(`pit_box_stripe_${li}`, boxLineGeo, matStripe, false);
        line.position.set(lx, L.apronH + 0.012 * S, L.bldgZ + L.bldgD * 0.5 + 1.25 * S);
        animGroup.add(line);
    }
    boxLineGeo.dispose();

    // 2. Ground Floor Structural Walls & Twin Hollow Garage Bays
    const frontWallZ = L.bldgZ + L.bldgD * 0.5;
    const backWallZ = L.bldgZ - L.bldgD * 0.5;

    const rearWall = markNamedPart(makeMesh('pit_rear_wall', makeRoundedBox(L.bldgW + 0.06 * S, L.bayH, 0.42 * S, 0.04 * S, 2, 2.5), matConcrete));
    rearWall.position.set(0, L.bayBaseY + L.bayH * 0.5, backWallZ + 0.21 * S);
    animGroup.add(rearWall);

    const sideWallGeo = makeRoundedBox(L.pierW, L.bayH - 0.02 * S, L.bldgD - 0.46 * S, 0.04 * S, 2, 2.5);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const sw = markNamedPart(makeMesh(`pit_side_wall_${tag}`, sideWallGeo, matConcrete));
        sw.position.set(sx * (L.bldgW * 0.5 - L.pierW * 0.5), L.bayBaseY + L.bayH * 0.5, L.bldgZ + 0.23 * S);
        animGroup.add(sw);
    }
    sideWallGeo.dispose();

    const centerPier = markNamedPart(makeMesh('pit_center_pier', makeRoundedBox(L.pierW, L.bayH - 0.02 * S, L.bldgD - 0.52 * S, 0.04 * S, 2, 2.5), matTrim));
    centerPier.position.set(0, L.bayBaseY + L.bayH * 0.5, L.bldgZ + 0.20 * S);
    animGroup.add(centerPier);

    // Interior epoxy bay floors, rear tool cabinets, ceiling LED bars, and raised roll-up shutters
    const bayFloorGeo = makeRoundedBox(L.bayClearW - 0.08 * S, 0.04 * S, L.bldgD - 0.58 * S, 0.015 * S, 1, 2.5);
    const cabinetGeo = makeRecessedPanel(L.bayClearW * 0.68, 1.15 * S, 0.56 * S, 0.08 * S, 0.08 * S, 0.02 * S);
    const shutterBoxGeo = makeRoundedBox(L.bayClearW + 0.04 * S, 0.36 * S, 0.36 * S, 0.03 * S, 1, 2.5);
    const shutterSlatGeo = makeRoundedBox(L.bayClearW - 0.04 * S, 0.16 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    const ledStripGeo = makeRoundedBox(L.bayClearW * 0.72, 0.07 * S, 0.18 * S, 0.015 * S, 1, 2.6);

    for (const [bi, bx] of [[1, -L.bayCenterX], [2, L.bayCenterX]]) {
        const bFloor = makeMesh(`pit_bay_floor_${bi}`, bayFloorGeo, matStripe);
        bFloor.position.set(bx, L.bayBaseY + 0.02 * S, L.bldgZ + 0.22 * S);
        animGroup.add(bFloor);

        const cab = makeMesh(`pit_tool_cabinet_${bi}`, cabinetGeo, matLivery);
        cab.position.set(bx, L.bayBaseY + 0.60 * S, backWallZ + 0.68 * S);
        animGroup.add(cab);

        const sBox = makeMesh(`pit_shutter_box_${bi}`, shutterBoxGeo, matTrim);
        sBox.position.set(bx, L.bayBaseY + L.bayH - 0.18 * S, frontWallZ - 0.16 * S);
        animGroup.add(sBox);

        for (let si = 0; si < 3; si++) {
            const slat = makeMesh(`pit_shutter_slat_${bi}_${si + 1}`, shutterSlatGeo, matSteel);
            slat.position.set(bx, L.bayBaseY + L.bayH - 0.44 * S - si * 0.17 * S, frontWallZ - 0.08 * S);
            animGroup.add(slat);
        }

        const led = makeMesh(`pit_bay_led_${bi}`, ledStripGeo, matGlow, false);
        led.position.set(bx, L.bayBaseY + L.bayH - 0.06 * S, L.bldgZ + 0.45 * S);
        animGroup.add(led);
    }
    bayFloorGeo.dispose(); cabinetGeo.dispose(); shutterBoxGeo.dispose(); shutterSlatGeo.dispose(); ledStripGeo.dispose();

    // 3. Second-Floor Structural Slab, Cantilevered Pit Canopy & Tension Struts
    const midSlab = markNamedPart(makeMesh('pit_mid_deck_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.bldgW + 0.28 * S, L.slabH, L.bldgD + 0.24 * S, 0.05 * S, 2, 2.5)), matConcrete));
    midSlab.position.set(0, L.bayBaseY + L.bayH + L.slabH * 0.5 - 0.02 * S, L.bldgZ);
    animGroup.add(midSlab);

    const canopyFascia = markNamedPart(makeMesh('pit_canopy_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.bldgW + 0.54 * S, 0.62 * S, L.canopyProj, 0.06 * S, 2, 2.4)), matLivery));
    canopyFascia.position.set(0, L.bayBaseY + L.bayH + 0.26 * S, frontWallZ + L.canopyProj * 0.5 - 0.04 * S);
    animGroup.add(canopyFascia);

    const canopyTrim = makeMesh('pit_canopy_accent_strip', makeRoundedBox(L.bldgW + 0.60 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.6), matGlow, false);
    canopyTrim.position.set(0, L.bayBaseY + L.bayH + 0.02 * S, frontWallZ + L.canopyProj - 0.06 * S);
    animGroup.add(canopyTrim);

    for (const [ti, tx] of [[1, -(L.bldgW * 0.5 - L.pierW * 0.5)], [2, 0], [3, L.bldgW * 0.5 - L.pierW * 0.5]]) {
        makeStrutBetween(
            `canopy_brace_${ti}`,
            [tx, L.bayBaseY + L.bayH - 0.72 * S, frontWallZ - 0.04 * S],
            [tx, L.bayBaseY + L.bayH + 0.02 * S, frontWallZ + L.canopyProj - 0.22 * S],
            0.055 * S, matSteel, { parent: animGroup, embed: 0.04 * S }
        );
    }

    // 512px Motorsport Header Signage on Canopy Fascia
    const matBanner = makeCanvasDecal('mat_pit_header_banner', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.livery;
        ctx2d.fillRect(0, 0, w, 16);
        ctx2d.fillRect(0, h - 16, w, 16);
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#EEF2F6' : '#1B1F26';
                ctx2d.fillRect(18 + c * 20, 24 + r * 20, 20, 20);
                ctx2d.fillRect(w - 98 + c * 20, 24 + r * 20, 20, 20);
            }
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('APEX MOTORSPORT · PIT 01-02', w * 0.5, h * 0.52, w - 230);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.10, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('pit_canopy_sign', canopyFascia, matBanner, [L.bldgW * 0.62, 0.44 * S], { face: '+z', surfaceOffset: 0.018 * S, parent: animGroup });

    // 4. Second-Floor Paddock Club Suite, Glass Curtain Wall & Balcony
    const suiteW = L.bldgW - 0.56 * S;
    const suiteD = L.bldgD - 1.15 * S;
    const suiteZ = backWallZ + suiteD * 0.5 + 0.18 * S;
    const suiteFrontZ = suiteZ + suiteD * 0.5;

    const suiteCore = markNamedPart(makeMesh('paddock_suite_core', makeRoundedBox(suiteW - 0.12 * S, L.upperH - 0.04 * S, suiteD - 0.16 * S, 0.05 * S, 2, 2.5), matTrim));
    suiteCore.position.set(0, L.deck2Y + L.upperH * 0.5, suiteZ - 0.06 * S);
    animGroup.add(suiteCore);

    const glassFront = markNamedPart(makeMesh('paddock_glass_front', makeRoundedBox(suiteW - 0.32 * S, L.upperH - 0.36 * S, 0.08 * S, 0.015 * S, 1, 2.6), matGlass, false));
    glassFront.position.set(0, L.deck2Y + L.upperH * 0.5, suiteFrontZ + 0.02 * S);
    animGroup.add(glassFront);

    const mullionGeo = makeRoundedBox(0.11 * S, L.upperH - 0.04 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    const mullionCount = 5;
    for (let mi = 0; mi < mullionCount; mi++) {
        const mx = -suiteW * 0.46 + (mi / (mullionCount - 1)) * (suiteW * 0.92);
        const mul = makeMesh(`paddock_mullion_${mi + 1}`, mullionGeo, matSteel);
        mul.position.set(mx, L.deck2Y + L.upperH * 0.5, suiteFrontZ + 0.05 * S);
        animGroup.add(mul);
    }
    mullionGeo.dispose();

    // Balcony railing along front overhang
    const railZ = frontWallZ + L.canopyProj - 0.18 * S;
    const railTopY = L.deck2Y + 0.98 * S;
    const postGeo = makeRoundedBox(0.08 * S, 1.02 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    for (let pi = 0; pi < 6; pi++) {
        const px = -(L.bldgW * 0.48) + (pi / 5) * (L.bldgW * 0.96);
        const post = makeMesh(`balcony_post_${pi + 1}`, postGeo, matSteel);
        post.position.set(px, L.deck2Y + 0.49 * S, railZ);
        animGroup.add(post);
    }
    postGeo.dispose();

    const topRail = makeMesh('balcony_top_rail', makeRoundedBox(L.bldgW * 0.98, 0.07 * S, 0.10 * S, 0.02 * S, 1, 2.5), matSteel);
    topRail.position.set(0, railTopY, railZ);
    const midRail = makeMesh('balcony_mid_rail', makeRoundedBox(L.bldgW * 0.96, 0.05 * S, 0.06 * S, 0.015 * S, 1, 2.5), matLivery);
    midRail.position.set(0, L.deck2Y + 0.52 * S, railZ + 0.018 * S);
    animGroup.add(topRail, midRail);

    // 5. Roof Deck, Parapet Coping & Rooftop HVAC (Top-Down Detail)
    const roofSlab = markNamedPart(makeMesh('pit_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.bldgW + 0.16 * S, L.roofSlabH, L.bldgD + 0.36 * S, 0.05 * S, 2, 2.5)), matConcrete));
    roofSlab.position.set(0, L.deck2Y + L.upperH + L.roofSlabH * 0.5 - 0.02 * S, L.bldgZ + 0.24 * S);
    animGroup.add(roofSlab);

    const roofCap = makeMesh('pit_roof_livery_fascia', makeRoundedBox(L.bldgW + 0.26 * S, 0.22 * S, 0.22 * S, 0.04 * S, 1, 2.5), matLivery);
    roofCap.position.set(0, L.roofTopY + 0.08 * S, L.bldgZ + L.bldgD * 0.5 + 0.34 * S);
    animGroup.add(roofCap);

    const hvacGeo = makeRecessedPanel(1.35 * S, 0.68 * S, 0.98 * S, 0.10 * S, 0.08 * S, 0.025 * S, { upAxis: '+y' });
    for (const [hi, hx] of [[1, -L.bldgW * 0.28], [2, -L.bldgW * 0.08]]) {
        const hvac = makeMesh(`roof_hvac_unit_${hi}`, hvacGeo, matSteel);
        hvac.position.set(hx, L.roofTopY + 0.32 * S, L.bldgZ - 0.45 * S);
        animGroup.add(hvac);
    }
    hvacGeo.dispose();

    const roofHatch = makeMesh('roof_access_hatch', makeRoundedBox(1.15 * S, 0.26 * S, 1.15 * S, 0.04 * S, 1, 2.5), matTrim);
    roofHatch.position.set(-L.bldgW * 0.22, L.roofTopY + 0.11 * S, L.bldgZ + 1.15 * S);
    animGroup.add(roofHatch);

    // 6. Back Facade Storytelling (Back-3/4 Detail: Service Alcove, Bumper Pads & Fire Ladder)
    const backDoor = markNamedPart(makeMesh('pit_back_service_door', makeRecessedPanel(1.25 * S, 2.15 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.025 * S, { upAxis: '-z' }), matTrim));
    backDoor.position.set(-L.bldgW * 0.24, L.bayBaseY + 1.08 * S, backWallZ - 0.06 * S);
    animGroup.add(backDoor);

    const matBackPlaque = makeCanvasDecal('mat_pit_back_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.livery;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PADDOCK ACCESS', w * 0.5, h * 0.52, w - 40);
    }, { width: 384, height: 128, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('pit_back_sign', rearWall, matBackPlaque, [1.55 * S, 0.46 * S], { face: '-z', offsetUV: [L.bldgW * 0.24, 0.88 * S], surfaceOffset: 0.018 * S, parent: animGroup });

    const ladderX = L.bldgW * 0.34;
    const ladderZ = backWallZ - 0.18 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `back_ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
            [ladderX + sgn * 0.24 * S, L.bayBaseY + 0.15 * S, ladderZ],
            [ladderX + sgn * 0.24 * S, L.roofTopY + 0.35 * S, ladderZ],
            0.026 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
        );
    }
    for (let ri = 0; ri < 8; ri++) {
        const ry = L.bayBaseY + 0.55 * S + ri * 0.72 * S;
        makeStrutBetween(
            `back_ladder_rung_${ri + 1}`,
            [ladderX - 0.24 * S, ry, ladderZ],
            [ladderX + 0.24 * S, ry, ladderZ],
            0.018 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
        );
    }

    const breakerBox = makeMesh('back_electrical_box', makeRecessedPanel(0.82 * S, 1.05 * S, 0.24 * S, 0.07 * S, 0.06 * S, 0.02 * S, { upAxis: '-z' }), matSteel);
    breakerBox.position.set(L.bldgW * 0.12, L.bayBaseY + 1.45 * S, backWallZ - 0.08 * S);
    animGroup.add(breakerBox);

    // 7. Structure Knob 1: Asymmetric Race Control Tower & Pit-Exit Signal Gantry
    let towerGroup = null;
    if (L.hasControlTower) {
        const towerX = L.bldgW * 0.29;
        const towerZ = L.bldgZ + 0.15 * S;
        const towerBaseY = L.roofTopY - 0.04 * S;

        const towerPlinth = markNamedPart(makeMesh('control_tower_base', makeRoundedBox(L.towerW, 0.55 * S, L.towerD, 0.05 * S, 2, 2.5), matTrim));
        towerPlinth.position.set(towerX, towerBaseY + 0.275 * S, towerZ);
        animGroup.add(towerPlinth);

        const towerBody = markNamedPart(makeMesh('control_tower_cabin', makeRoundedBox(L.towerW - 0.14 * S, L.towerH, L.towerD - 0.14 * S, 0.06 * S, 2, 2.5, 1.06), matConcrete));
        towerBody.position.set(towerX, towerBaseY + 0.52 * S + L.towerH * 0.5, towerZ);
        animGroup.add(towerBody);

        const towerGlass = makeMesh('control_tower_glass', makeRoundedBox(L.towerW + 0.06 * S, L.towerH * 0.52, L.towerD + 0.06 * S, 0.04 * S, 1, 2.6), matGlass, false);
        towerGlass.position.set(towerX, towerBaseY + 0.56 * S + L.towerH * 0.56, towerZ);
        animGroup.add(towerGlass);

        const towerRoof = markNamedPart(makeMesh('control_tower_visor_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.42 * S, 0.28 * S, L.towerD + 0.52 * S, 0.05 * S, 2, 2.4)), matLivery));
        towerRoof.position.set(towerX, towerBaseY + 0.52 * S + L.towerH + 0.12 * S, towerZ + 0.12 * S);
        animGroup.add(towerRoof);

        // Broadcast Mast, Dish & Aviation Beacon
        const mastBaseY = towerBaseY + 0.52 * S + L.towerH + 0.24 * S;
        const mastTopY = mastBaseY + 2.35 * S;
        makeStrutBetween('control_mast_pole', [towerX + 0.52 * S, mastBaseY, towerZ - 0.35 * S], [towerX + 0.52 * S, mastTopY, towerZ - 0.35 * S], [0.075 * S, 0.04 * S], matSteel, { parent: animGroup, embed: 0.05 * S });

        const rDish = 0.52 * S;
        const dishGeo = makeLatheProfile([[0, 0], [rDish * 0.45, 0.05 * S], [rDish, 0.22 * S], [rDish * 0.94, 0.26 * S], [rDish * 0.38, 0.10 * S], [0, 0.06 * S]], 14);
        const dish = makeMesh('control_broadcast_dish', dishGeo, matStripe);
        dish.position.set(towerX + 0.52 * S, mastBaseY + 1.35 * S, towerZ - 0.12 * S);
        dish.rotation.x = Math.PI * 0.36;
        animGroup.add(dish);
        dishGeo.dispose();

        const beacon = makeMesh('control_aviation_beacon', new THREE.SphereGeometry(0.14 * S, 10, 8), matGlow, false);
        beacon.position.set(towerX + 0.52 * S, mastTopY + 0.08 * S, towerZ - 0.35 * S);
        animGroup.add(beacon);

        // 5-Pod Pit Exit Signal Gantry on Front Canopy
        const podGeo = makeRoundedBox(0.24 * S, 0.24 * S, 0.22 * S, 0.04 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.08 * S, 8, 6);
        for (let gi = 0; gi < 5; gi++) {
            const gx = -1.1 * S + gi * 0.55 * S;
            const pod = makeMesh(`pit_signal_pod_${gi + 1}`, podGeo, matTrim);
            pod.position.set(gx, L.bayBaseY + L.bayH + 0.68 * S, frontWallZ + L.canopyProj - 0.14 * S);
            const lens = makeMesh(`pit_signal_lens_${gi + 1}`, lensGeo, matGlow, false);
            lens.position.set(gx, L.bayBaseY + L.bayH + 0.68 * S, frontWallZ + L.canopyProj - 0.03 * S);
            animGroup.add(pod, lens);
        }
        podGeo.dispose(); lensGeo.dispose();
        towerGroup = [towerPlinth, towerBody, towerRoof];
    }

    // 8. Structure Knob 2: Pit-Wall Telemetry Stand, Tire Racks & Fuel Rig (Clamped to Plinth)
    if (L.hasPitEquipment) {
        // Front-left Pit Wall Telemetry Desk
        const desk = markNamedPart(makeMesh('pit_telemetry_desk', makeRoundedBox(1.85 * S, 1.05 * S, 0.72 * S, 0.05 * S, 2, 2.5), matTrim));
        placeOnPlinth(desk, plinth, { xRatio: -0.74, zRatio: 0.68, margin: 0.35 * S, embed: 0.02 * S });
        animGroup.add(desk);

        const deskRoof = makeMesh('pit_telemetry_canopy', makeRoundedBox(2.02 * S, 0.10 * S, 0.96 * S, 0.03 * S, 1, 2.5), matLivery);
        deskRoof.position.set(desk.position.x, desk.position.y + 1.55 * S, desk.position.z);
        animGroup.add(deskRoof);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `telemetry_post_${sgn > 0 ? 'l' : 'r'}`,
                [desk.position.x + sgn * 0.82 * S, desk.position.y + 0.45 * S, desk.position.z - 0.24 * S],
                [desk.position.x + sgn * 0.82 * S, desk.position.y + 1.54 * S, desk.position.z - 0.24 * S],
                0.035 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
            );
        }

        const monitorHost = makeMesh('pit_telemetry_screen_box', makeRoundedBox(1.18 * S, 0.44 * S, 0.14 * S, 0.02 * S, 1, 2.5), matSteel);
        monitorHost.position.set(desk.position.x, desk.position.y + 0.78 * S, desk.position.z - 0.12 * S);
        monitorHost.rotation.x = -0.22;
        animGroup.add(monitorHost);

        const matScreen = makeCanvasDecal('mat_pit_telemetry_ui', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D141C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 4;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.beginPath();
            ctx2d.moveTo(20, h * 0.68);
            ctx2d.lineTo(w * 0.28, h * 0.40);
            ctx2d.lineTo(w * 0.52, h * 0.56);
            ctx2d.lineTo(w * 0.76, h * 0.26);
            ctx2d.lineTo(w - 20, h * 0.38);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('LAP 42 · P1  1:18.402', 24, 42, w - 48);
        }, { width: 384, height: 160, transparent: false, roughness: 0.14, metalness: 0.05, dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
        mountSurfaceDecal('pit_telemetry_display', monitorHost, matScreen, [1.08 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.01 * S, parent: animGroup });

        // Stacked Slick Racing Tires (Front-right side beside Bay 2)
        const rTire = 0.34 * S;
        const tireGeo = makeLatheProfile([[0, 0], [rTire * 0.92, 0], [rTire, 0.04 * S], [rTire, 0.24 * S], [rTire * 0.92, 0.28 * S], [0, 0.28 * S]], 16);
        const rimRingGeo = makeLatheProfile([[0, 0], [rTire * 0.56, 0], [rTire * 0.56, 0.04 * S], [0, 0.04 * S]], 14);
        const stackBaseX = L.bldgW * 0.5 + 0.44 * S;
        const stackBaseZ = frontWallZ + 0.55 * S;
        for (let ti = 0; ti < 3; ti++) {
            const tire = makeMesh(`pit_slick_tire_${ti + 1}`, tireGeo, matRubber);
            tire.position.set(stackBaseX, L.apronH - 0.01 * S + ti * 0.275 * S, stackBaseZ);
            animGroup.add(tire);
        }
        const topRim = makeMesh('pit_slick_rim_cap', rimRingGeo, matLivery);
        topRim.position.set(stackBaseX, L.apronH + 0.81 * S, stackBaseZ);
        animGroup.add(topRim);
        tireGeo.dispose(); rimRingGeo.dispose();

        // Fuel Rig Cylinder on Left Pier
        const rFuel = 0.26 * S;
        const fuelGeo = makeLatheProfile([[0, 0], [rFuel, 0], [rFuel, 0.95 * S], [rFuel * 0.72, 1.08 * S], [0, 1.08 * S]], 14);
        const fuelRig = markNamedPart(makeMesh('pit_fuel_rig', fuelGeo, matLivery));
        fuelRig.position.set(-(L.bldgW * 0.5 + 0.42 * S), L.apronH - 0.01 * S, frontWallZ + 0.38 * S);
        animGroup.add(fuelRig);
        fuelGeo.dispose();

        // Overhead Swivel Air-Gun Boom under Front Canopy
        makeStrutBetween(
            'pit_air_boom_arm',
            [-L.bayCenterX, L.bayBaseY + L.bayH - 0.05 * S, frontWallZ + 0.55 * S],
            [-L.bayCenterX + 0.85 * S, L.bayBaseY + L.bayH - 0.28 * S, frontWallZ + 1.35 * S],
            0.036 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.apronH, L.apronD * 0.5 - 0.35 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [-L.bldgW * 0.12, L.roofTopY + 0.02 * S, L.bldgZ + 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [-L.bayCenterX, L.apronH + 0.04 * S, L.bldgZ + 0.45 * S], [0, 0, 0], { accepts: ['prop_small', 'character_driver'] });
    addSocket('slot_2', animGroup, [L.bayCenterX, L.apronH + 0.04 * S, L.bldgZ + 0.45 * S], [0, 0, 0], { accepts: ['prop_small', 'character_driver'] });

    addAutoCollider(plinth, { name: 'col_pit_apron', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([rearWall, centerPier, midSlab, roofSlab], { name: 'col_pit_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (towerGroup) {
        addAutoCollider(towerGroup, { name: 'col_control_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}