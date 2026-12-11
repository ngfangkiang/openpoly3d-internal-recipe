// Asset: modular_metal_arch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Industrial Metal Archway with 3-Tier Facade, Recessed Service Bays & Walkable Colliders

export const meta = {
    id: 'modular_metal_arch',
    name: 'Modular Metal Arch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_portal', 'tiling_wall'],
    sceneTags: ['modular', 'metal', 'arch', 'industrial', 'portal', 'gantry', 'steel'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brushed_steel', options: ['brushed_steel', 'industrial_hazard', 'dark_iron_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archStyle: { type: 'select', group: 'structure', default: 'chamfered_gantry', options: ['chamfered_gantry', 'ribbed_vault', 'clean_portal'] },
        hasOverheadBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Brushed Steel Gantry',
            values: { colorway: 'brushed_steel', accentColor: '', wallHeight: 3.0, archStyle: 'chamfered_gantry', hasOverheadBeacon: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Clean Portal',
            values: { colorway: 'brushed_steel', accentColor: '', wallHeight: 2.6, archStyle: 'clean_portal', hasOverheadBeacon: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Hazard Vault',
            values: { colorway: 'industrial_hazard', accentColor: '', wallHeight: 3.4, archStyle: 'ribbed_vault', hasOverheadBeacon: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Sector Gate',
            values: { colorway: 'dark_iron_brass', accentColor: '#00E5FF', wallHeight: 3.2, archStyle: 'chamfered_gantry', hasOverheadBeacon: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Dark Iron Ribbed Arch',
            values: { colorway: 'dark_iron_brass', accentColor: '#FF9E2C', wallHeight: 3.0, archStyle: 'ribbed_vault', hasOverheadBeacon: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_metal_wall', 'modular_metal_floor', 'modular_blast_door', 'industrial_cargo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brushed_steel', 'industrial_hazard', 'dark_iron_brass'], 'brushed_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archStyle = pick(options.archStyle, ['chamfered_gantry', 'ribbed_vault', 'clean_portal'], 'chamfered_gantry');
    const hasOverheadBeacon = options.hasOverheadBeacon !== undefined ? Boolean(options.hasOverheadBeacon) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archStyle, hasOverheadBeacon, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        brushed_steel: {
            primary: '#9AA8B6',
            trim: '#464F5B',
            hardware: '#CBD5E0',
            plinth: '#525964',
            stripe: '#D4A24C',
            emissive: '#00E5FF',
            signBg: '#2C343E',
            signText: '#EEF5FB'
        },
        industrial_hazard: {
            primary: '#7D8792',
            trim: '#353C45',
            hardware: '#D4A24C',
            plinth: '#484E57',
            stripe: '#E5A924',
            emissive: '#FF9E2C',
            signBg: '#282D34',
            signText: '#FFD166'
        },
        dark_iron_brass: {
            primary: '#4A525E',
            trim: '#2E343D',
            hardware: '#D4A24C',
            plinth: '#3B4048',
            stripe: '#C68B3C',
            emissive: '#FF9E2C',
            signBg: '#1F242B',
            signText: '#F4D48A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brushed_steel;
    const emissiveHex = resolveHex(accentColor, pal.emissive);

    const archClearH = Math.min(2.22, wallHeight - 0.54);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        archClearW: 1.24,
        archClearH,
        sidePierW: 0.38,
        dadoH: 0.44,
        corniceH: 0.22,
        headerH: wallHeight - 0.22 - archClearH,
        jambW: 0.09,
        rPipe: 0.022,
        rBolt: 0.018
    });

    const matPrimary = makeMat('mat_arch_steel', 'primary_surface', {
        color: pal.primary,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_arch_frame', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.48,
        metalness: 0.46,
        hdrMetalness: 0.78,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matHardware = makeMat('mat_arch_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoYRange: [0, L.wallH]
    });
    const matPlinth = makeMat('mat_arch_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.88,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#9ADCF8',
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.65,
        depthWrite: false
    });
    const matEmissive = makeMat('mat_arch_emissive', 'emissive_core', {
        color: emissiveHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: emissiveHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: emissiveHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: emissiveHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSectorDecal = makeCanvasDecal('mat_sector_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(22, 22, 34, h - 44);
        ctx.fillRect(w - 56, 22, 34, h - 44);
        ctx.fillStyle = pal.signText;
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY-04 // ARCH', w * 0.5, h * 0.44, w - 140);
        ctx.font = 'bold 24px monospace';
        ctx.fillStyle = pal.stripe;
        ctx.fillText('CLEARANCE 2.2M  |  LOAD 12T', w * 0.5, h * 0.74, w - 140);
    }, { width: 512, height: 160, roughness: 0.38, metalness: 0.25, transparent: false });

    const matHazardDecal = makeCanvasDecal('mat_hazard_stripe_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252A30';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        for (let i = -h; i < w + h; i += 48) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 24, 0);
            ctx.lineTo(i + 24 - h, h);
            ctx.lineTo(i - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1B1F24';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 256, height: 96, roughness: 0.52, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
        const eHex = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_arch_steel) matByName.mat_arch_steel.color.set(p.primary);
        if (matByName.mat_arch_frame) matByName.mat_arch_frame.color.set(p.trim);
        if (matByName.mat_arch_hardware) matByName.mat_arch_hardware.color.set(p.hardware);
        if (matByName.mat_arch_plinth) matByName.mat_arch_plinth.color.set(p.plinth);
        if (matByName.mat_arch_emissive) {
            matByName.mat_arch_emissive.color.set(eHex);
            setDayEmissive(matByName.mat_arch_emissive, eHex, 0.35);
            setNightEmissive(matByName.mat_arch_emissive, eHex, 1.65);
        }
    });

    // 1. Primary Structural Piers (Flush at x = ±1.000m via flatAxes: ['x'])
    const pierBodyH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierBodyH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.024, L.dadoH - 0.08, L.wallD + 0.036, 0.012, 2, 2.4));
    const plinthGeo = makeRoundedBox(L.sidePierW - 0.006, 0.10, L.wallD + 0.056, 0.010, 1, 2.4);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, L.archClearH, L.wallD + 0.028, 0.010, 2, 2.5));
    const pierRecessGeo = makeRecessedPanel(L.sidePierW - 0.11, Math.max(0.76, L.archClearH - L.dadoH - 0.38), 0.042, 0.034, 0.026, 0.008);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    const leftColliderParts = [];
    const rightColliderParts = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const bucket = sgn > 0 ? leftColliderParts : rightColliderParts;

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matPrimary));
        pier.position.set(pierX, pierBodyH * 0.5, 0);
        animGroup.add(pier);
        bucket.push(pier);

        const plinth = markNamedPart(makeMesh(`pier_footing_${tag}`, plinthGeo, matPlinth));
        plinth.position.set(pierX - sgn * 0.003, 0.05, 0);
        animGroup.add(plinth);
        bucket.push(plinth);

        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(pierX - sgn * 0.012, 0.10 + (L.dadoH - 0.08) * 0.5, 0);
        animGroup.add(dado);
        bucket.push(dado);

        const jamb = markNamedPart(makeMesh(`arch_jamb_${tag}`, jambGeo, matTrim));
        jamb.position.set(sgn * (L.archClearW * 0.5 + L.jambW * 0.5), L.archClearH * 0.5, 0);
        animGroup.add(jamb);

        const bayCenterY = L.dadoH + (L.archClearH - L.dadoH - 0.24) * 0.5;
        const bayX = pierX + sgn * 0.022;
        for (const zSgn of [1, -1]) {
            const faceTag = zSgn > 0 ? 'front' : 'back';
            const recess = makeMesh(`pier_recess_${faceTag}_${tag}`, pierRecessGeo, matTrim);
            recess.position.set(bayX, bayCenterY, zSgn * (L.wallD * 0.5 + 0.012));
            if (zSgn < 0) recess.rotation.y = Math.PI;
            animGroup.add(recess);
        }

        // Front & back dado hazard decals
        const hazardFront = mountSurfaceDecal(`decal_hazard_front_${tag}`, dado, matHazardDecal, [L.sidePierW - 0.07, 0.11], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.02]
        });
        if (hazardFront) animGroup.add(hazardFront);
        const hazardBack = mountSurfaceDecal(`decal_hazard_back_${tag}`, dado, matHazardDecal, [L.sidePierW - 0.07, 0.11], {
            face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.02]
        });
        if (hazardBack) animGroup.add(hazardBack);

        // Exposed structural flange bolts on front and back
        const boltYs = [0.24, L.archClearH * 0.52, L.archClearH - 0.16];
        for (let bi = 0; bi < boltYs.length; bi++) {
            for (const zSgn of [1, -1]) {
                const bolt = makeMesh(`pier_bolt_${tag}_${bi}_${zSgn > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
                bolt.position.set(sgn * (L.archClearW * 0.5 + L.jambW * 0.5), boltYs[bi], zSgn * (L.wallD * 0.5 + 0.018));
                animGroup.add(bolt);
            }
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    plinthGeo.dispose();
    jambGeo.dispose();
    pierRecessGeo.dispose();
    boltGeo.dispose();

    // 2. Header Bulkhead, Cornice & Sculpted Arch Spandrels
    const header = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.archClearW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matPrimary
    ));
    header.position.set(0, L.archClearH + L.headerH * 0.5, 0);
    animGroup.add(header);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const soffitBeam = markNamedPart(makeMesh(
        'arch_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.archClearW + 0.02, 0.072, L.wallD + 0.026, 0.008, 2, 2.5)),
        matTrim
    ));
    soffitBeam.position.set(0, L.archClearH + 0.036, 0);
    animGroup.add(soffitBeam);

    // Recessed header fascia bays (front & back) + mounted sector signage decal
    const headerBayW = L.archClearW - 0.16;
    const headerBayH = Math.max(0.24, L.headerH - 0.12);
    const headerRecessGeo = makeRecessedPanel(headerBayW, headerBayH, 0.044, 0.032, 0.026, 0.008);
    let headerBayFront = null;
    for (const zSgn of [1, -1]) {
        const bay = makeMesh(`header_recess_${zSgn > 0 ? 'front' : 'back'}`, headerRecessGeo, matTrim);
        bay.position.set(0, L.archClearH + 0.06 + headerBayH * 0.5, zSgn * (L.wallD * 0.5 + 0.014));
        if (zSgn < 0) bay.rotation.y = Math.PI;
        animGroup.add(bay);
        if (zSgn > 0) headerBayFront = bay;
    }
    headerRecessGeo.dispose();

    const signPlate = markNamedPart(makeMesh(
        'header_sign_plate',
        makeRoundedBox(0.68, 0.21, 0.022, 0.006, 1, 2.4),
        matHardware
    ));
    signPlate.position.set(0, L.archClearH + 0.06 + headerBayH * 0.5, L.wallD * 0.5 + 0.036);
    animGroup.add(signPlate);
    const signDecal = mountSurfaceDecal('decal_sector_sign_front', signPlate, matSectorDecal, [0.64, 0.18], {
        face: '+z', surfaceOffset: 0.0045
    });
    if (signDecal) animGroup.add(signDecal);

    // Sculpted Arch Knee Spandrels (Beveled Extrude — true arched/chamfered metal portal silhouette)
    const spandrelSpan = archStyle === 'clean_portal' ? 0.24 : 0.34;
    const spandrelPts = archStyle === 'ribbed_vault'
        ? [
            [0.0, 0.0],
            [spandrelSpan, 0.0],
            [spandrelSpan, -0.05],
            [spandrelSpan * 0.62, -spandrelSpan * 0.18],
            [spandrelSpan * 0.28, -spandrelSpan * 0.48],
            [0.08, -spandrelSpan * 0.88],
            [0.0, -spandrelSpan]
        ]
        : [
            [0.0, 0.0],
            [spandrelSpan, 0.0],
            [spandrelSpan, -0.06],
            [0.06, -spandrelSpan],
            [0.0, -spandrelSpan]
        ];
    const spandrelDepth = L.wallD + 0.022;
    const spandrelGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(spandrelPts, spandrelDepth, 0.010, { axis: 'z', cornerRadius: 0.012 }));
    const spandrelPtsR = spandrelPts.map(([px, py]) => [-px, py]).reverse();
    const spandrelGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(spandrelPtsR, spandrelDepth, 0.010, { axis: 'z', cornerRadius: 0.012 }));

    const spandrelL = markNamedPart(makeMesh('arch_spandrel_l', spandrelGeoL, matTrim));
    spandrelL.position.set(-L.archClearW * 0.5 - 0.01, L.archClearH + 0.01, 0);
    const spandrelR = markNamedPart(makeMesh('arch_spandrel_r', spandrelGeoR, matTrim));
    spandrelR.position.set(L.archClearW * 0.5 + 0.01, L.archClearH + 0.01, 0);
    animGroup.add(spandrelL, spandrelR);
    spandrelGeoL.dispose();
    spandrelGeoR.dispose();

    // Central keystone crown clamp
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, 0.08], [0.14, 0.08], [0.09, -0.09], [-0.09, -0.09]],
        L.wallD + 0.078, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone_plate', keystoneGeo, matHardware));
    keystone.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // 3. Top-Down Detail: Cable Tray & Service Hatch on Cornice Deck (strictly inside |x| <= 0.94m)
    const cableTray = markNamedPart(makeMesh(
        'top_cable_tray',
        makeRoundedBox(1.84, 0.036, 0.14, 0.008, 1, 2.4),
        matHardware
    ));
    cableTray.position.set(0, L.wallH + 0.014, -0.06);
    animGroup.add(cableTray);

    const topHatch = makeMesh(
        'top_service_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.032, 0.16, 0.008, 1, 2.4)),
        matPrimary
    );
    topHatch.position.set(-0.56, L.wallH + 0.012, 0.09);
    animGroup.add(topHatch);

    // 4. Structure Knob Variants: Chamfered Gantry Struts vs Ribbed Vault Arches
    if (archStyle === 'chamfered_gantry') {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const zSgn of [1, -1]) {
                const faceTag = zSgn > 0 ? 'f' : 'b';
                const strut = makeStrutBetween(
                    `gantry_brace_${tag}_${faceTag}`,
                    [sgn * (L.archClearW * 0.5 + 0.02), L.archClearH - 0.36, zSgn * (L.wallD * 0.5 + 0.024)],
                    [sgn * (L.archClearW * 0.5 - 0.30), L.archClearH + 0.04, zSgn * (L.wallD * 0.5 + 0.024)],
                    0.024,
                    matHardware,
                    { embed: 0.015, radialSeg: 8, parent: animGroup }
                );
                if (zSgn > 0) markNamedPart(strut);
            }
            // Side conduit pipe running vertically up each pier
            const conduitX = sgn * (L.wallW * 0.5 - 0.065);
            const conduitPts = [
                [conduitX, 0.12, L.wallD * 0.5 + 0.028],
                [conduitX, L.archClearH + 0.10, L.wallD * 0.5 + 0.028],
                [conduitX - sgn * 0.12, L.wallH - L.corniceH - 0.04, L.wallD * 0.5 + 0.028]
            ];
            const conduit = makeMesh(
                `pier_conduit_${tag}`,
                makeTaperedTube(conduitPts, L.rPipe, 14, 8),
                matHardware
            );
            animGroup.add(conduit);
        }
    } else if (archStyle === 'ribbed_vault') {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.archClearH + 0.06, L.wallD + 0.072, 0.010, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rib = markNamedPart(makeMesh(`vault_pilaster_rib_${tag}`, ribGeo, matHardware));
            rib.position.set(sgn * (L.archClearW * 0.5 + 0.12), (L.archClearH + 0.06) * 0.5, 0);
            animGroup.add(rib);

            const cap = makeMesh(`vault_rib_cap_${tag}`, makeRoundedBox(0.14, 0.07, L.wallD + 0.09, 0.010, 1, 2.4), matTrim);
            cap.position.set(sgn * (L.archClearW * 0.5 + 0.12), L.archClearH + 0.06, 0);
            animGroup.add(cap);
        }
        ribGeo.dispose();

        // Overhead vault soffit ribs inside the arch throat
        const soffitRibGeo = makeRoundedBox(0.045, 0.045, L.wallD + 0.04, 0.008, 1, 2.4);
        for (let ri = -1; ri <= 1; ri++) {
            const sRib = makeMesh(`vault_soffit_rib_${ri + 2}`, soffitRibGeo, matHardware);
            sRib.position.set(ri * 0.34, L.archClearH - 0.008, 0);
            animGroup.add(sRib);
        }
        soffitRibGeo.dispose();
    }

    // 5. Optional Overhead Status Beacon & Portal Strip Lights (<= 10% Emissive Accent)
    if (hasOverheadBeacon) {
        const beaconHousing = markNamedPart(makeMesh(
            'beacon_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.075, 0.12, 0.012, 2, 2.4)),
            matTrim
        ));
        beaconHousing.position.set(0, L.wallH - L.corniceH + 0.02, L.wallD * 0.5 + 0.065);
        animGroup.add(beaconHousing);

        const beaconCore = markNamedPart(makeMesh(
            'beacon_core',
            makeRoundedBox(0.32, 0.032, 0.044, 0.008, 1, 2.4),
            matEmissive,
            false
        ));
        beaconCore.position.set(0, L.wallH - L.corniceH + 0.012, L.wallD * 0.5 + 0.108);
        animGroup.add(beaconCore);

        const beaconLens = makeMesh(
            'beacon_lens',
            makeRoundedBox(0.35, 0.044, 0.056, 0.010, 1, 2.4),
            matGlass,
            false
        );
        beaconLens.position.set(0, L.wallH - L.corniceH + 0.012, L.wallD * 0.5 + 0.112);
        animGroup.add(beaconLens);

        // Side vertical status strips embedded in portal jambs (front face only)
        const stripGeo = makeRoundedBox(0.018, 0.28, 0.016, 0.004, 1, 2.2);
        for (const sgn of [-1, 1]) {
            const strip = makeMesh(`jamb_status_strip_${sgn > 0 ? 'l' : 'r'}`, stripGeo, matEmissive, false);
            strip.position.set(sgn * (L.archClearW * 0.5 + L.jambW * 0.5), L.archClearH - 0.44, L.wallD * 0.5 + 0.018);
            animGroup.add(strip);
        }
        stripGeo.dispose();
    }

    // 6. Standard Modular 2m Snap Sockets & Walkable 3-Box Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(leftColliderParts, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rightColliderParts, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([header, cornice, soffitBeam], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}