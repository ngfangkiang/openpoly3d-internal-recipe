// Asset: neon_street_archway | Pack: cyberpunk_district | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'neon_street_archway',
    name: 'Neon Street Archway',
    pack: 'cyberpunk_district',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['street_archway', 'night_neon_signage', 'equippable_sockets'],
    sceneTags: ['cyberpunk', 'neon', 'archway', 'gate', 'street', 'signage', 'city', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_tokyo', options: ['neo_tokyo', 'cyber_jade', 'synth_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 5.8, min: 4.8, max: 6.8, step: 0.5 },
        hasSideBladeAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neo Tokyo Archway', values: { colorway: 'neo_tokyo', accentColor: '', archSpan: 5.8, hasSideBladeAndLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Alleyway Jade Gate', values: { colorway: 'cyber_jade', accentColor: '', archSpan: 4.8, hasSideBladeAndLanterns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Boulevard Arch', values: { colorway: 'neo_tokyo', accentColor: '', archSpan: 6.8, hasSideBladeAndLanterns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Neon District', values: { colorway: 'neo_tokyo', accentColor: '#00E5FF', archSpan: 6.3, hasSideBladeAndLanterns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Industrial Amber Span', values: { colorway: 'synth_amber', accentColor: '#FF9E2C', archSpan: 5.3, hasSideBladeAndLanterns: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyber_ramen_kiosk', 'neon_vending_terminal', 'hover_delivery_bike', 'cyberpunk_street_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeFlaredRoof,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, placeOnPlinth,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_tokyo', 'cyber_jade', 'synth_amber'], 'neo_tokyo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 4.8, 6.8, 5.8);
    const hasSideBladeAndLanterns = options.hasSideBladeAndLanterns !== undefined ? Boolean(options.hasSideBladeAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, hasSideBladeAndLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        neo_tokyo: {
            pillar: '#2A3142', trim: '#566074', concrete: '#3E4450', accent: '#C93B4B',
            hardware: '#B8C4D0', neonPrimary: '#00E5FF', neonSecondary: '#FF3B6B'
        },
        cyber_jade: {
            pillar: '#233839', trim: '#4F6668', concrete: '#3A4346', accent: '#2E8B6E',
            hardware: '#C4D0CC', neonPrimary: '#00F5A8', neonSecondary: '#00C8FF'
        },
        synth_amber: {
            pillar: '#362D32', trim: '#665A60', concrete: '#443E42', accent: '#D48A32',
            hardware: '#D4A24C', neonPrimary: '#FF9E2C', neonSecondary: '#FF4B5C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_tokyo;
    const neonMainHex = resolveHex(accentColor, pal.neonPrimary);
    const neonSecHex = pal.neonSecondary;

    const L = strictLayout({
        S,
        halfSpan: (archSpan * 0.5) * S,
        plinthW: 1.56 * S,
        plinthH: 0.36 * S,
        plinthD: 1.72 * S,
        pedestalW: 1.24 * S,
        pedestalH: 0.58 * S,
        pedestalD: 1.38 * S,
        pillarW: 0.88 * S,
        pillarH: 4.35 * S,
        pillarD: 0.96 * S,
        beamW: (archSpan + 2.35) * S,
        beamH: 0.62 * S,
        beamD: 1.08 * S,
        marqueeW: Math.min(archSpan * 0.68, 4.1) * S,
        marqueeH: 1.12 * S,
        marqueeD: 0.56 * S,
        roofW: (archSpan + 3.15) * S,
        roofD: 2.15 * S,
        pitchH: 0.78 * S,
        roofThick: 0.14 * S,
        roofSag: 0.12 * S
    });

    const matConcrete = makeMat('mat_arch_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matPillar = makeMat('mat_arch_pillar', 'primary_surface', {
        color: pal.pillar, roughness: 0.48, metalness: 0.16, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_arch_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.82
    });
    const matAccent = makeMat('mat_arch_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.44, metalness: 0.10
    });
    const matHardware = makeMat('mat_arch_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_arch_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matNeonPrimary = makeMat('mat_arch_neon_primary', 'emissive_core', {
        color: neonMainHex, roughness: 0.14, metalness: 0.08,
        emissive: neonMainHex, emissiveIntensity: nightMode ? 1.75 : 0.40,
        dayEmissive: neonMainHex, dayEmissiveIntensity: 0.40,
        nightEmissive: neonMainHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matNeonSecondary = makeMat('mat_arch_neon_secondary', 'emissive_core', {
        color: neonSecHex, roughness: 0.14, metalness: 0.08,
        emissive: neonSecHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: neonSecHex, dayEmissiveIntensity: 0.35,
        nightEmissive: neonSecHex, nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo;
        const g1 = rHex(applied.accentColor, p.neonPrimary);
        if (matByName.mat_arch_concrete) matByName.mat_arch_concrete.color.set(p.concrete);
        if (matByName.mat_arch_pillar) matByName.mat_arch_pillar.color.set(p.pillar);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_accent) matByName.mat_arch_accent.color.set(p.accent);
        if (matByName.mat_arch_hardware) matByName.mat_arch_hardware.color.set(p.hardware);
        if (matByName.mat_arch_neon_primary) {
            matByName.mat_arch_neon_primary.color.set(g1);
            setDayEmissive(matByName.mat_arch_neon_primary, g1, 0.40);
            setNightEmissive(matByName.mat_arch_neon_primary, g1, 1.75);
        }
        if (matByName.mat_arch_neon_secondary) {
            matByName.mat_arch_neon_secondary.color.set(p.neonSecondary);
            setDayEmissive(matByName.mat_arch_neon_secondary, p.neonSecondary, 0.35);
            setNightEmissive(matByName.mat_arch_neon_secondary, p.neonSecondary, 1.55);
        }
    });

    const pedBaseY = L.plinthH - 0.02 * S;
    const pillarBaseY = pedBaseY + L.pedestalH - 0.03 * S;
    const pillarTopY = pillarBaseY + L.pillarH;
    const beamCenterY = pillarTopY - L.beamH * 0.42;

    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.45);
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.06 * S, 2, 2.45, 0.92));
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.06 * S, 2, 2.40, 0.90));
    const collarGeo = makeRoundedBox(L.pillarW + 0.14 * S, 0.18 * S, L.pillarD + 0.14 * S, 0.03 * S, 2, 2.5);
    const bollardGeo = makeRoundedBox(0.16 * S, 0.38 * S, 0.16 * S, 0.03 * S, 1, 2.5);
    const servicePanelGeo = makeRecessedPanel(0.46 * S, 0.72 * S, 0.12 * S, 0.06 * S, 0.06 * S, 0.015 * S);
    const neonStripGeo = makeRoundedBox(0.065 * S, L.pillarH * 0.72, 0.065 * S, 0.02 * S, 1, 2.4);
    const capPlateGeo = makeRoundedBox(L.pillarW + 0.22 * S, 0.22 * S, L.pillarD + 0.22 * S, 0.04 * S, 2, 2.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const px = sgn * L.halfSpan;

        const plinth = markNamedPart(makeMesh(`arch_plinth_${side}`, plinthGeo, matConcrete));
        plinth.position.set(px, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const pedestal = markNamedPart(makeMesh(`arch_pedestal_${side}`, pedGeo, matTrim));
        pedestal.position.set(px, pedBaseY + L.pedestalH * 0.5, 0);
        animGroup.add(pedestal);

        for (const [bx, bz, tag] of [[-0.78, 0.78, 'fl'], [0.78, 0.78, 'fr'], [-0.78, -0.78, 'bl'], [0.78, -0.78, 'br']]) {
            const bollard = makeMesh(`arch_bollard_${side}_${tag}`, bollardGeo, matAccent);
            placeOnPlinth(bollard, plinth, { xRatio: bx, zRatio: bz, margin: 0.08 * S, embed: 0.02 * S });
            animGroup.add(bollard);
        }

        const pillar = markNamedPart(makeMesh(`arch_pillar_${side}`, pillarGeo, matPillar));
        pillar.position.set(px, pillarBaseY + L.pillarH * 0.5, 0);
        animGroup.add(pillar);

        for (const [ci, frac] of [[1, 0.22], [2, 0.56], [3, 0.84]]) {
            const taperAtC = 1 - 0.10 * frac;
            const collar = makeMesh(`arch_pillar_collar_${side}_${ci}`, collarGeo, matTrim);
            collar.scale.set(taperAtC, 1, taperAtC);
            collar.position.set(px, pillarBaseY + L.pillarH * frac, 0);
            animGroup.add(collar);
        }

        const capPlate = makeMesh(`arch_pillar_cap_${side}`, capPlateGeo, matAccent);
        capPlate.position.set(px, pillarTopY + 0.06 * S, 0);
        animGroup.add(capPlate);

        const panelY = pillarBaseY + L.pillarH * 0.36;
        const taperAtPanel = 1 - 0.10 * 0.36;
        const panelZ = L.pillarD * 0.5 * taperAtPanel + 0.04 * S;
        for (const sz of [1, -1]) {
            const sp = makeMesh(`arch_service_panel_${side}_${sz > 0 ? 'f' : 'b'}`, servicePanelGeo, matTrim);
            sp.position.set(px, panelY, sz * panelZ);
            sp.rotation.y = sz > 0 ? 0 : Math.PI;
            animGroup.add(sp);
        }

        const innerX = px - sgn * (L.pillarW * 0.48 + 0.03 * S);
        const strip = makeMesh(`arch_inner_neon_${side}`, neonStripGeo, matNeonPrimary, false);
        strip.position.set(innerX, pillarBaseY + L.pillarH * 0.50, 0);
        animGroup.add(strip);

        const braceStartX = px - sgn * (L.pillarW * 0.42);
        const braceEndX = px - sgn * (L.pillarW * 0.42 + 0.92 * S);
        for (const sz of [-0.26 * S, 0.26 * S]) {
            makeStrutBetween(
                `arch_knee_brace_${side}_${sz > 0 ? 'f' : 'b'}`,
                [braceStartX, beamCenterY - 1.12 * S, sz],
                [braceEndX, beamCenterY - L.beamH * 0.38, sz],
                0.055 * S, matHardware, { parent: animGroup, embed: 0.04 * S }
            );
        }
    }
    plinthGeo.dispose(); pedGeo.dispose(); pillarGeo.dispose(); collarGeo.dispose();
    bollardGeo.dispose(); servicePanelGeo.dispose(); neonStripGeo.dispose(); capPlateGeo.dispose();

    const lowerBeam = markNamedPart(makeMesh('arch_lower_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.06 * S, 2, 2.45)), matPillar));
    lowerBeam.position.set(0, beamCenterY, 0);
    animGroup.add(lowerBeam);

    const lowerTrim = makeMesh('arch_beam_trim_stripe', makeRoundedBox(L.beamW + 0.08 * S, 0.14 * S, L.beamD + 0.08 * S, 0.03 * S, 2, 2.5), matAccent);
    lowerTrim.position.set(0, beamCenterY - L.beamH * 0.34, 0);
    animGroup.add(lowerTrim);

    const upperBeamY = beamCenterY + L.beamH * 0.5 + 0.88 * S;
    const upperBeam = markNamedPart(makeMesh('arch_upper_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.36 * S, 0.42 * S, L.beamD + 0.14 * S, 0.06 * S, 2, 2.45)), matTrim));
    upperBeam.position.set(0, upperBeamY, 0);
    animGroup.add(upperBeam);

    const trussCount = 6;
    const trussSpan = L.halfSpan * 1.72;
    for (let ti = 0; ti < trussCount; ti++) {
        const x0 = -trussSpan * 0.5 + (ti / trussCount) * trussSpan;
        const x1 = -trussSpan * 0.5 + ((ti + 1) / trussCount) * trussSpan;
        const yBot = beamCenterY + L.beamH * 0.42;
        const yTop = upperBeamY - 0.18 * S;
        const isUp = ti % 2 === 0;
        makeStrutBetween(
            `arch_truss_diag_${ti + 1}`,
            [x0, isUp ? yBot : yTop, 0],
            [x1, isUp ? yTop : yBot, 0],
            0.042 * S, matHardware, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const marqueeY = (beamCenterY + upperBeamY) * 0.5 + 0.04 * S;
    const marqueeBox = markNamedPart(makeMesh('arch_marquee_box', makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.05 * S, 2, 2.45), matPillar));
    marqueeBox.position.set(0, marqueeY, 0);
    animGroup.add(marqueeBox);

    const marqueeFrameGeo = makeRecessedPanel(L.marqueeW - 0.14 * S, L.marqueeH - 0.14 * S, 0.10 * S, 0.07 * S, 0.05 * S, 0.015 * S);
    const marqueeGlassGeo = makeRoundedBox(L.marqueeW - 0.30 * S, L.marqueeH - 0.30 * S, 0.03 * S, 0.01 * S, 1, 2.5);
    for (const sz of [1, -1]) {
        const mf = makeMesh(`arch_marquee_frame_${sz > 0 ? 'f' : 'b'}`, marqueeFrameGeo, matTrim);
        mf.position.set(0, marqueeY, sz * (L.marqueeD * 0.5 + 0.03 * S));
        mf.rotation.y = sz > 0 ? 0 : Math.PI;
        animGroup.add(mf);

        const mg = makeMesh(`arch_marquee_glass_${sz > 0 ? 'f' : 'b'}`, marqueeGlassGeo, matGlass, false);
        mg.position.set(0, marqueeY, sz * (L.marqueeD * 0.5 + 0.075 * S));
        animGroup.add(mg);
    }
    marqueeFrameGeo.dispose(); marqueeGlassGeo.dispose();

    const matMarqueeSign = makeCanvasDecal('mat_arch_marquee_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: '#121826', primaryColor: neonMainHex, accentColor: neonSecHex
        });
        ctx2d.strokeStyle = neonMainHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NEO SECTOR 09', w * 0.5, h * 0.44, w - 72);
        ctx2d.fillStyle = neonSecHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('CYBER MARKET · OPEN 24H', w * 0.5, h * 0.74, w - 84);
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.08, transparent: false,
        dayEmissive: neonMainHex, dayEmissiveIntensity: 0.42,
        nightEmissive: neonMainHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    mountSurfaceDecal('arch_marquee_sign_front', marqueeBox, matMarqueeSign, [L.marqueeW - 0.34 * S, L.marqueeH - 0.34 * S], {
        face: '+z', surfaceOffset: 0.052 * S, parent: animGroup
    });
    mountSurfaceDecal('arch_marquee_sign_back', marqueeBox, matMarqueeSign, [L.marqueeW - 0.34 * S, L.marqueeH - 0.34 * S], {
        face: '-z', surfaceOffset: 0.052 * S, parent: animGroup
    });

    const railGeo = makeRoundedBox(L.marqueeW + 0.24 * S, 0.075 * S, 0.075 * S, 0.025 * S, 1, 2.4);
    for (const sy of [1, -1]) {
        for (const sz of [1, -1]) {
            const rail = makeMesh(`arch_marquee_neon_rail_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, railGeo, sy > 0 ? matNeonPrimary : matNeonSecondary, false);
            rail.position.set(0, marqueeY + sy * (L.marqueeH * 0.5 + 0.06 * S), sz * (L.marqueeD * 0.5 + 0.05 * S));
            animGroup.add(rail);
        }
    }
    railGeo.dispose();

    const archPts = [];
    const archSpanInner = L.halfSpan - L.pillarW * 0.42;
    for (let ai = 0; ai <= 10; ai++) {
        const u = ai / 10;
        const ax = -archSpanInner + u * archSpanInner * 2;
        const ay = beamCenterY - L.beamH * 0.5 - 0.38 * S + Math.sin(u * Math.PI) * 0.32 * S;
        archPts.push([ax, ay, L.beamD * 0.42]);
    }
    const neonArchGeo = makeTaperedTube(archPts, 0.042 * S, 18, 8);
    const neonArchFront = markNamedPart(makeMesh('arch_neon_halo_front', neonArchGeo, matNeonSecondary, false));
    animGroup.add(neonArchFront);
    const neonArchBack = makeMesh('arch_neon_halo_back', neonArchGeo, matNeonSecondary, false);
    neonArchBack.position.z = -L.beamD * 0.84;
    animGroup.add(neonArchBack);
    neonArchGeo.dispose();

    const roofBaseY = upperBeamY + 0.16 * S;
    const roofMesh = markNamedPart(makeMesh('arch_flared_canopy', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matPillar));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeY = roofBaseY + L.pitchH + 0.05 * S;
    const ridgeSpine = markNamedPart(makeMesh('arch_roof_ridge_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.22 * S, 0.28 * S, 0.04 * S, 2, 2.5)), matAccent));
    ridgeSpine.position.set(0, ridgeY, 0);
    animGroup.add(ridgeSpine);

    const finialGeo = makeRoundedBox(0.26 * S, 0.42 * S, 0.34 * S, 0.04 * S, 2, 2.5, 0.72);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`arch_roof_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matHardware);
        fin.position.set(sgn * (L.roofW * 0.5 + 0.04 * S), ridgeY + 0.14 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const ventPodGeo = makeRoundedBox(0.76 * S, 0.24 * S, 0.54 * S, 0.04 * S, 2, 2.5);
    for (const [vi, vx] of [[1, -1.25 * S], [2, 1.25 * S]]) {
        const pod = makeMesh(`arch_roof_vent_pod_${vi}`, ventPodGeo, matTrim);
        pod.position.set(vx, roofBaseY + L.pitchH * 0.58, -0.34 * S);
        pod.rotation.x = -0.26;
        animGroup.add(pod);
    }
    ventPodGeo.dispose();

    if (hasSideBladeAndLanterns) {
        const bladeX = L.halfSpan + L.pillarW * 0.5 + 0.56 * S;
        const bladeY = pillarBaseY + L.pillarH * 0.60;
        const bladeW = 0.64 * S;
        const bladeH = 2.05 * S;
        const bladeD = 0.22 * S;

        const sideBlade = markNamedPart(makeMesh('arch_vertical_blade_sign', makeRoundedBox(bladeW, bladeH, bladeD, 0.04 * S, 2, 2.45), matPillar));
        sideBlade.position.set(bladeX, bladeY, 0);
        animGroup.add(sideBlade);

        for (const dy of [-0.62 * S, 0.62 * S]) {
            makeStrutBetween(
                `arch_blade_bracket_${dy > 0 ? 't' : 'b'}`,
                [L.halfSpan + L.pillarW * 0.42, bladeY + dy, 0],
                [bladeX - bladeW * 0.44, bladeY + dy, 0],
                0.042 * S, matHardware, { parent: animGroup, embed: 0.04 * S }
            );
        }

        const matBladeDecal = makeCanvasDecal('mat_arch_blade_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
                bgColor: '#161428', primaryColor: neonSecHex, accentColor: neonMainHex
            });
            ctx2d.strokeStyle = neonSecHex;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            for (const [gi, ch] of ['N', 'E', 'O', '0', '9'].entries()) {
                ctx2d.fillText(ch, w * 0.5, h * (0.17 + gi * 0.165), w - 48);
            }
        }, {
            width: 256, height: 512, roughness: 0.20, metalness: 0.06, transparent: false,
            dayEmissive: neonSecHex, dayEmissiveIntensity: 0.40,
            nightEmissive: neonSecHex, nightEmissiveIntensity: 1.50
        });

        mountSurfaceDecal('arch_blade_sign_front', sideBlade, matBladeDecal, [bladeW - 0.12 * S, bladeH - 0.16 * S], {
            face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
        });
        mountSurfaceDecal('arch_blade_sign_back', sideBlade, matBladeDecal, [bladeW - 0.12 * S, bladeH - 0.16 * S], {
            face: '-z', surfaceOffset: 0.012 * S, parent: animGroup
        });

        const bladeCapGeo = makeRoundedBox(bladeW + 0.08 * S, 0.08 * S, bladeD + 0.06 * S, 0.02 * S, 1, 2.5);
        for (const sy of [-1, 1]) {
            const bCap = makeMesh(`arch_blade_neon_cap_${sy > 0 ? 't' : 'b'}`, bladeCapGeo, matNeonPrimary, false);
            bCap.position.set(bladeX, bladeY + sy * (bladeH * 0.5 + 0.04 * S), 0);
            animGroup.add(bCap);
        }
        bladeCapGeo.dispose();

        const boxX = -(L.halfSpan + L.pillarW * 0.5 + 0.24 * S);
        const boxY = pillarBaseY + 1.48 * S;
        const utilityBox = markNamedPart(makeMesh('arch_utility_junction_box', makeRecessedPanel(0.42 * S, 0.78 * S, 0.56 * S, 0.06 * S, 0.06 * S, 0.018 * S, { upAxis: '-x' }), matTrim));
        utilityBox.position.set(boxX, boxY, 0);
        animGroup.add(utilityBox);

        const conduitPts = [
            [boxX + 0.06 * S, boxY + 0.36 * S, 0.12 * S],
            [boxX - 0.06 * S, boxY + 0.95 * S, 0.14 * S],
            [boxX + 0.08 * S, beamCenterY - 0.35 * S, 0.12 * S],
            [-(L.halfSpan + 0.15 * S), beamCenterY, 0.08 * S]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, 0.048 * S, 16, 8);
        animGroup.add(makeMesh('arch_power_conduit', conduitGeo, matHardware));
        conduitGeo.dispose();

        const mastX = -(L.halfSpan * 0.65);
        const mastBaseY = roofBaseY + L.pitchH * 0.48;
        const mastTopY = ridgeY + 1.15 * S;
        makeStrutBetween('arch_comm_mast', [mastX, mastBaseY, 0], [mastX, mastTopY, 0], [0.055 * S, 0.032 * S], matHardware, { parent: animGroup, embed: 0.05 * S });

        const rDish = 0.36 * S;
        const dishGeo = makeLatheProfile([[0, 0], [rDish * 0.45, 0.03 * S], [rDish, 0.14 * S], [rDish * 0.92, 0.18 * S], [0, 0.06 * S]], 12);
        const dish = markNamedPart(makeMesh('arch_comm_dish', dishGeo, matTrim));
        dish.position.set(mastX - 0.08 * S, mastTopY - 0.36 * S, 0.12 * S);
        dish.rotation.set(Math.PI * 0.42, 0.35, 0.25);
        animGroup.add(dish);
        dishGeo.dispose();

        const rBeacon = 0.085 * S;
        const beacon = makeMesh('arch_mast_beacon', new THREE.SphereGeometry(rBeacon, 10, 8), matNeonSecondary, false);
        beacon.position.set(mastX, mastTopY + 0.04 * S, 0);
        animGroup.add(beacon);

        const rLantern = 0.16 * S;
        const lanternCoreGeo = makeLatheProfile([
            [0, -0.22 * S], [rLantern * 0.72, -0.20 * S], [rLantern, -0.04 * S],
            [rLantern, 0.08 * S], [rLantern * 0.72, 0.20 * S], [0, 0.22 * S]
        ], 8);
        const lanternCapGeo = makeRoundedBox(rLantern * 1.9, 0.06 * S, rLantern * 1.9, 0.015 * S, 1, 2.4);
        const lanternY = beamCenterY - L.beamH * 0.5 - 0.68 * S;
        for (const [li, lx] of [[1, -L.halfSpan * 0.48], [2, 0], [3, L.halfSpan * 0.48]]) {
            makeStrutBetween(
                `arch_lantern_chain_${li}`,
                [lx, beamCenterY - L.beamH * 0.46, 0],
                [lx, lanternY + 0.22 * S, 0],
                0.018 * S, matHardware, { parent: animGroup, embed: 0.025 * S }
            );
            const core = makeMesh(`arch_lantern_core_${li}`, lanternCoreGeo, li === 2 ? matNeonPrimary : matNeonSecondary, false);
            core.position.set(lx, lanternY, 0);
            const capTop = makeMesh(`arch_lantern_cap_t_${li}`, lanternCapGeo, matPillar);
            capTop.position.set(lx, lanternY + 0.21 * S, 0);
            const capBot = makeMesh(`arch_lantern_cap_b_${li}`, lanternCapGeo, matPillar);
            capBot.position.set(lx, lanternY - 0.21 * S, 0);
            animGroup.add(core, capTop, capBot);
        }
        lanternCoreGeo.dispose(); lanternCapGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, ridgeY + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.halfSpan, pillarBaseY + L.pillarH * 0.55, L.pillarD * 0.5 + 0.05 * S], [0, 0, 0], { accepts: ['prop_small'] });

    const totalPillarH = pillarTopY;
    addCollider({
        name: 'col_arch_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [L.halfSpan, totalPillarH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, totalPillarH * 0.5, L.plinthD * 0.5]
    });
    addCollider({
        name: 'col_arch_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-L.halfSpan, totalPillarH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, totalPillarH * 0.5, L.plinthD * 0.5]
    });
    const lintelBotY = beamCenterY - L.beamH * 0.5;
    const lintelTopY = ridgeY + 0.20 * S;
    addCollider({
        name: 'col_arch_lintel', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, (lintelBotY + lintelTopY) * 0.5, 0],
        halfExtents: [L.roofW * 0.5, (lintelTopY - lintelBotY) * 0.5, L.roofD * 0.5]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}