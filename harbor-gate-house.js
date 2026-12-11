// Asset: harbor_gate_house | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Maritime vinyl_chibi harbor gatehouse with vaulted archway, articulated barrier arm,
// asymmetric beacon watchtower cupola, skinned pennant flag, and twin-chain harbor sign.

export const meta = {
    id: 'harbor_gate_house',
    name: 'Harbor Gate House',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'articulated_barrier', 'equippable_sockets'],
    sceneTags: ['building', 'harbor', 'gatehouse', 'maritime', 'port', 'pirate', 'coastal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'navy_slate', options: ['navy_slate', 'weathered_teal', 'crimson_port'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.6, max: 5.8, step: 0.3 },
        hasWatchtowerAndSign: { type: 'boolean', group: 'structure', default: true },
        gateOpen: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Navy Harbor Gate', values: { colorway: 'navy_slate', accentColor: '', footprintWidth: 5.2, hasWatchtowerAndSign: true, gateOpen: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pier Arch', values: { colorway: 'navy_slate', accentColor: '', footprintWidth: 4.6, hasWatchtowerAndSign: false, gateOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Port Bastion', values: { colorway: 'weathered_teal', accentColor: '', footprintWidth: 5.8, hasWatchtowerAndSign: true, gateOpen: 0.85, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Beacon Lit Harbor', values: { colorway: 'crimson_port', accentColor: '#FF9E2C', footprintWidth: 5.2, hasWatchtowerAndSign: true, gateOpen: 0.5, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Open Wharf Gate', values: { colorway: 'weathered_teal', accentColor: '#00E5FF', footprintWidth: 5.5, hasWatchtowerAndSign: false, gateOpen: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_beacon_lighthouse', 'coastal_cargo_crane', 'wooden_quay_pier_kit', 'maritime_supply_crates'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bindAutoSkinByAxis, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['navy_slate', 'weathered_teal', 'crimson_port'], 'navy_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.6, 5.8, 5.2);
    const hasWatchtowerAndSign = options.hasWatchtowerAndSign !== undefined ? Boolean(options.hasWatchtowerAndSign) : true;
    const gateOpen = clamp(options.gateOpen, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasWatchtowerAndSign, gateOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        navy_slate: {
            plaster: '#EAE2D2', timber: '#6E4726', darkTimber: '#4D3119',
            stone: '#737D88', roof: '#314963', cloth: '#C93B4B', glow: '#FF9E2C'
        },
        weathered_teal: {
            plaster: '#E8E6DA', timber: '#66482D', darkTimber: '#47301C',
            stone: '#6D7A7A', roof: '#2E6B6B', cloth: '#D97B29', glow: '#FFBE42'
        },
        crimson_port: {
            plaster: '#F0E6D8', timber: '#5C3820', darkTimber: '#3E2414',
            stone: '#6E727C', roof: '#8B303A', cloth: '#2F6FD6', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.navy_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const archW = clamp(footprintWidth * 0.40, 1.85, 2.35, 2.10) * S;
    const pierW = (footprintWidth * S - archW) * 0.5;
    const L = strictLayout({
        S,
        hasWatchtowerAndSign,
        gateOpen,
        plinthW: (footprintWidth + 1.15) * S,
        plinthH: 0.28 * S,
        plinthD: 4.35 * S,
        apronH: 0.14 * S,
        archW,
        archHalfW: archW * 0.5,
        pierW,
        pierH: 2.35 * S,
        pierD: 2.95 * S,
        pierCenterX: archW * 0.5 + pierW * 0.5,
        galleryW: (footprintWidth + 0.24) * S,
        galleryH: 1.55 * S,
        galleryD: 3.18 * S,
        roofW: (footprintWidth + 1.05) * S,
        roofD: 4.05 * S,
        pitchH: 1.55 * S,
        roofThick: 0.16 * S,
        roofSag: (roleProfile.roofSag || 0.10) * S
    });

    const matPlaster = makeMat('mat_harbor_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.84, metalness: 0.02, weathering: 'subtle'
    });
    const matTimber = makeMat('mat_harbor_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matDarkTimber = makeMat('mat_harbor_timber_dark', 'secondary_trim', {
        color: pal.darkTimber, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matStone = makeMat('mat_harbor_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matRoof = makeMat('mat_harbor_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matCloth = makeMat('mat_harbor_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_harbor_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_harbor_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBarrierWhite = makeMat('mat_harbor_barrier_white', 'secondary_trim', {
        color: '#F4EFE4', roughness: 0.52, metalness: 0.04
    });
    const matGlow = makeMat('mat_harbor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.navy_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_harbor_plaster) matByName.mat_harbor_plaster.color.set(p.plaster);
        if (matByName.mat_harbor_timber) matByName.mat_harbor_timber.color.set(p.timber);
        if (matByName.mat_harbor_timber_dark) matByName.mat_harbor_timber_dark.color.set(p.darkTimber);
        if (matByName.mat_harbor_stone) matByName.mat_harbor_stone.color.set(p.stone);
        if (matByName.mat_harbor_roof) matByName.mat_harbor_roof.color.set(p.roof);
        if (matByName.mat_harbor_cloth) matByName.mat_harbor_cloth.color.set(p.cloth);
        if (matByName.mat_harbor_glow) {
            matByName.mat_harbor_glow.color.set(g);
            setDayEmissive(matByName.mat_harbor_glow, g, 0.24);
            setNightEmissive(matByName.mat_harbor_glow, g, 1.55);
        }
    });

    // 1. Stepped Quay Plinth & Boardwalk Planks
    const seawallApron = makeMesh('harbor_seawall_apron', makeRoundedBox(L.plinthW + 0.18 * S, L.apronH, L.plinthD + 0.18 * S, 0.05 * S, 2, 2.45), matStone);
    seawallApron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(seawallApron);

    const plinth = markNamedPart(makeMesh('harbor_quay_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plankCount = 9;
    const plankSpanZ = L.plinthD - 0.34 * S;
    const plankStepZ = plankSpanZ / plankCount;
    const plankGeo = makeRoundedBox(L.archW - 0.12 * S, 0.06 * S, plankStepZ * 0.84, 0.015 * S, 1, 2.5);
    for (let i = 0; i < plankCount; i++) {
        const pz = -plankSpanZ * 0.5 + (i + 0.5) * plankStepZ;
        const plank = makeMesh(`quay_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matTimber : matDarkTimber);
        plank.position.set((rand() - 0.5) * 0.03 * S, L.plinthH + 0.015 * S, pz);
        plank.rotation.y = (rand() - 0.5) * 0.035;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // 2. Left & Right Tapered Gatehouse Piers + Vaulted Archway
    const pierBaseY = L.plinthH - 0.02 * S;
    const pierGeo = makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.06 * S, 2, 2.45, 0.94);
    const pierDadoGeo = makeRoundedBox(L.pierW + 0.10 * S, 0.62 * S, L.pierD + 0.10 * S, 0.05 * S, 2, 2.5);
    const pierL = markNamedPart(makeMesh('gate_pier_l', pierGeo, matStone));
    pierL.position.set(L.pierCenterX, pierBaseY + L.pierH * 0.5, 0);
    const pierR = markNamedPart(makeMesh('gate_pier_r', pierGeo, matStone));
    pierR.position.set(-L.pierCenterX, pierBaseY + L.pierH * 0.5, 0);
    const dadoL = makeMesh('pier_dado_l', pierDadoGeo, matStone);
    dadoL.position.set(L.pierCenterX, pierBaseY + 0.31 * S, 0);
    const dadoR = makeMesh('pier_dado_r', pierDadoGeo, matStone);
    dadoR.position.set(-L.pierCenterX, pierBaseY + 0.31 * S, 0);
    animGroup.add(pierL, pierR, dadoL, dadoR);
    pierGeo.dispose();
    pierDadoGeo.dispose();

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.24 * S, 0.035 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const outerX = sx * (L.pierCenterX + L.pierW * 0.48);
        for (const sz of [-1, 1]) {
            for (let qi = 0; qi < 4; qi++) {
                const qy = pierBaseY + 0.80 * S + qi * 0.38 * S;
                const q = makeMesh(`pier_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${qi + 1}`, quoinGeo, matStone);
                q.position.set(outerX, qy, sz * (L.pierD * 0.48));
                animGroup.add(q);
            }
        }
    }
    quoinGeo.dispose();

    const archSpringY = pierBaseY + L.pierH - 0.72 * S;
    const archSpanW = L.archW + 0.26 * S;
    const archPts = [[-archSpanW * 0.5, 0.74 * S], [archSpanW * 0.5, 0.74 * S], [archSpanW * 0.5, 0]];
    const archSteps = 10;
    for (let k = 0; k <= archSteps; k++) {
        const ang = (k / archSteps) * Math.PI;
        const ax = Math.cos(ang) * (L.archHalfW + 0.02 * S);
        const ay = Math.sin(ang) * 0.52 * S;
        archPts.push([ax, ay]);
    }
    archPts.push([-archSpanW * 0.5, 0]);
    const archHeaderGeo = makeBeveledExtrude(archPts, L.pierD - 0.14 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.02 * S });
    const archHeader = markNamedPart(makeMesh('gate_arch_vault', archHeaderGeo, matStone));
    archHeader.position.set(0, archSpringY, 0);
    animGroup.add(archHeader);

    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.46 * S, 0.16 * S, 0.03 * S, 2, 2.5, 1.18));
    for (const sz of [-1, 1]) {
        const ks = makeMesh(`arch_keystone_${sz > 0 ? 'f' : 'b'}`, keystoneGeo, matStone);
        ks.position.set(0, archSpringY + 0.56 * S, sz * (L.pierD * 0.47 + 0.03 * S));
        animGroup.add(ks);
    }
    keystoneGeo.dispose();

    // Recessed Guard Door on Front Left Pier (recessDepth >= 0.18 * S)
    const guardDoor = markNamedPart(makeMesh('gate_guard_door', makeRecessedPanel(0.84 * S, 1.56 * S, 0.26 * S, 0.09 * S, 0.19 * S, 0.02 * S), matDarkTimber));
    guardDoor.position.set(L.pierCenterX, pierBaseY + 0.80 * S, L.pierD * 0.5 + 0.05 * S);
    animGroup.add(guardDoor);
    const doorRing = makeMesh('guard_door_handle', makeRoundedBox(0.08 * S, 0.16 * S, 0.07 * S, 0.02 * S, 1, 2.5), matBrass);
    doorRing.position.set(L.pierCenterX - 0.22 * S, pierBaseY + 0.78 * S, L.pierD * 0.5 + 0.09 * S);
    animGroup.add(doorRing);

    // 3. Upper Gatehouse Gallery + Timber Framing + Corbels
    const galleryBaseY = pierBaseY + L.pierH - 0.04 * S;
    const upperGallery = markNamedPart(makeMesh('gate_upper_gallery', makeRoundedBox(L.galleryW, L.galleryH, L.galleryD, 0.06 * S, 2, 2.45, 0.94), matPlaster));
    upperGallery.position.set(0, galleryBaseY + L.galleryH * 0.5, 0);
    animGroup.add(upperGallery);

    const beltBeam = makeMesh('gallery_belt_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.galleryW + 0.14 * S, 0.18 * S, L.galleryD + 0.14 * S, 0.035 * S, 2, 2.5)), matDarkTimber);
    beltBeam.position.set(0, galleryBaseY + 0.06 * S, 0);
    animGroup.add(beltBeam);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(`gallery_corbel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.pierCenterX + L.pierW * 0.24), galleryBaseY - 0.34 * S, sz * (L.pierD * 0.44)],
                [sx * (L.pierCenterX + L.pierW * 0.24), galleryBaseY + 0.02 * S, sz * (L.galleryD * 0.48)],
                0.065 * S, matDarkTimber, { parent: animGroup, embed: 0.03 * S });
        }
    }

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.galleryH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`gallery_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.galleryW * 0.48), galleryBaseY + L.galleryH * 0.5, sz * (L.galleryD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    // 4. Flared Maritime Roof + Sealed Gables + Ridge Beam + Dormer Vent
    const roofBaseY = galleryBaseY + L.galleryH - 0.05 * S;
    const roofMesh = markNamedPart(makeMesh('gate_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('gate_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matDarkTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.galleryD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.galleryW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`gate_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.galleryW * 0.44), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const dormerX = -L.galleryW * 0.24;
    const dormerY = roofBaseY + evalFlaredRoofY(dormerX, L.galleryD * 0.24, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.04 * S;
    const dormerBox = makeMesh('roof_dormer_body', makeRoundedBox(0.76 * S, 0.56 * S, 0.72 * S, 0.03 * S, 2, 2.5), matTimber);
    dormerBox.position.set(dormerX, dormerY, L.galleryD * 0.24);
    const dormerCap = makeMesh('roof_dormer_cap', makeFlaredRoof(0.96 * S, 0.34 * S, 0.90 * S, 0.08 * S, 0.03 * S, { ridgeAxis: 'z' }), matRoof);
    dormerCap.position.set(dormerX, dormerY + 0.24 * S, L.galleryD * 0.24);
    const dormerGlass = makeMesh('roof_dormer_glass', makeRoundedBox(0.42 * S, 0.30 * S, 0.05 * S, 0.01 * S, 1, 2.5), matGlow, false);
    dormerGlass.position.set(dormerX, dormerY - 0.02 * S, L.galleryD * 0.24 + 0.35 * S);
    animGroup.add(dormerBox, dormerCap, dormerGlass);

    // 5. Recessed Upper Gallery Windows (Front, Back & Sides)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.80 * S, 0.18 * S, 0.075 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.60 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.085 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = galleryBaseY + 0.84 * S;
    const taperWin = 1 - 0.06 * ((winY - galleryBaseY) / L.galleryH);
    const slopeZ = Math.atan2(L.galleryD * 0.5 * 0.06, L.galleryH);
    const slopeX = Math.atan2(L.galleryW * 0.5 * 0.06, L.galleryH);
    const winSlots = [
        [1, L.galleryW * 0.26, L.galleryD * 0.5 * taperWin + 0.02 * S, 0, -slopeZ],
        [2, -L.galleryW * 0.26, L.galleryD * 0.5 * taperWin + 0.02 * S, 0, -slopeZ],
        [3, L.galleryW * 0.24, -(L.galleryD * 0.5 * taperWin + 0.02 * S), Math.PI, -slopeZ],
        [4, -L.galleryW * 0.24, -(L.galleryD * 0.5 * taperWin + 0.02 * S), Math.PI, -slopeZ],
        [5, L.galleryW * 0.5 * taperWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX],
        [6, -(L.galleryW * 0.5 * taperWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSlots) {
        const wf = makeMesh(`gallery_win_frame_${wi}`, winFrameGeo, matDarkTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`gallery_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`gallery_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.40 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    // 6. Front Archway Lintel Crest Decal & Twin Harbor Wall Lanterns
    const plaqueMesh = markNamedPart(makeMesh('harbor_lintel_plaque', makeRoundedBox(0.86 * S, 0.62 * S, 0.10 * S, 0.025 * S, 2, 2.5), matDarkTimber));
    plaqueMesh.position.set(0, galleryBaseY + 0.78 * S, L.galleryD * 0.5 + 0.03 * S);
    animGroup.add(plaqueMesh);

    const anchorDecalMat = makeCanvasDecal('mat_harbor_anchor_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', { bgColor: pal.roof, primaryColor: '#E6B84C', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16, clipCircle: true });
    mountSurfaceDecal('harbor_arch_crest', plaqueMesh, anchorDecalMat, [0.48 * S, 0.48 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const lanternHoodGeo = makeLatheProfile([[0, 0], [0.16 * S, 0.01 * S], [0.11 * S, 0.12 * S], [0, 0.18 * S]], 8);
    const lanternCoreGeo = makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const lx = sgn * (L.archHalfW + 0.26 * S);
        const ly = pierBaseY + 1.88 * S;
        const lz = L.pierD * 0.5 + 0.22 * S;
        makeStrutBetween(`wall_lantern_arm_${sgn > 0 ? 'l' : 'r'}`, [lx, ly + 0.12 * S, L.pierD * 0.5 - 0.04 * S], [lx, ly + 0.12 * S, lz + 0.06 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const hood = makeMesh(`wall_lantern_hood_${sgn > 0 ? 'l' : 'r'}`, lanternHoodGeo, matIron);
        hood.position.set(lx, ly + 0.04 * S, lz);
        const core = makeMesh(`wall_lantern_glow_${sgn > 0 ? 'l' : 'r'}`, lanternCoreGeo, matGlow, false);
        core.position.set(lx, ly - 0.06 * S, lz);
        animGroup.add(hood, core);
    }
    lanternHoodGeo.dispose();
    lanternCoreGeo.dispose();

    // 7. Articulated Harbor Gate Barrier Arm (Zeroed Rest Pose + Offset Sink)
    const barrierZ = L.pierD * 0.5 + 0.34 * S;
    const barrierPivotX = -L.archHalfW - 0.16 * S;
    const barrierPivotY = L.plinthH + 0.94 * S;
    const barrierPedestal = markNamedPart(makeMesh('barrier_pedestal', makeRoundedBox(0.30 * S, 0.96 * S, 0.30 * S, 0.04 * S, 2, 2.5, 0.90), matIron));
    barrierPedestal.position.set(barrierPivotX, L.plinthH + 0.46 * S, barrierZ);
    const barrierRestPost = makeMesh('barrier_rest_cradle', makeRoundedBox(0.20 * S, 0.90 * S, 0.20 * S, 0.03 * S, 2, 2.5), matIron);
    barrierRestPost.position.set(L.archHalfW + 0.12 * S, L.plinthH + 0.43 * S, barrierZ);
    animGroup.add(barrierPedestal, barrierRestPost);

    const barrierPivot = markNamedPart(mountPivotAtLocal('barrier_arm_pivot', animGroup, [barrierPivotX, barrierPivotY, barrierZ], {
        role: 'barrier_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [0, 78] }, defaultOpenRatio: gateOpen
    }));
    const barrierOffset = makeOffsetGroup(barrierPivot, 'barrier_arm_offset', { rot: [0, 0, gateOpen * (75 * Math.PI / 180)] });

    const armTotalLen = L.archW + 0.34 * S;
    const stripeCount = 5;
    const stripeLen = armTotalLen / stripeCount;
    const stripeGeo = makeRoundedBox(stripeLen + 0.01 * S, 0.11 * S, 0.08 * S, 0.018 * S, 1, 2.5);
    for (let si = 0; si < stripeCount; si++) {
        const seg = makeMesh(`barrier_stripe_${si + 1}`, stripeGeo, si % 2 === 0 ? matCloth : matBarrierWhite);
        seg.position.set((si + 0.5) * stripeLen, 0, 0);
        barrierOffset.add(seg);
    }
    stripeGeo.dispose();

    const counterWeight = makeMesh('barrier_counterweight', makeRoundedBox(0.40 * S, 0.22 * S, 0.20 * S, 0.04 * S, 2, 2.5), matBrass);
    counterWeight.position.set(-0.22 * S, 0, 0);
    const pivotCap = makeMesh('barrier_hub_cap', makeRoundedBox(0.18 * S, 0.18 * S, 0.22 * S, 0.04 * S, 1, 2.5), matBrass);
    pivotCap.position.set(0, 0, 0);
    barrierOffset.add(counterWeight, pivotCap);

    // 8. Quay Props (Mooring Bollards, Cargo Barrel, Rear Hoist Beam — Clamped Inside Plinth)
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.17 * S, 0.07 * S], [0.11 * S, 0.10 * S],
        [0.10 * S, 0.34 * S], [0.15 * S, 0.38 * S], [0.14 * S, 0.46 * S], [0, 0.48 * S]
    ], 10);
    const bollardMaxX = L.plinthW * 0.5 - 0.26 * S;
    const bollardMaxZ = L.plinthD * 0.5 - 0.26 * S;
    for (const sgn of [-1, 1]) {
        const bol = makeMesh(`mooring_bollard_${sgn > 0 ? 'l' : 'r'}`, bollardGeo, matIron);
        bol.position.set(sgn * Math.min(L.pierCenterX + L.pierW * 0.28, bollardMaxX), L.plinthH - 0.01 * S, bollardMaxZ);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.27 * S, 0.28 * S], [0.27 * S, 0.44 * S], [0.22 * S, 0.68 * S], [0, 0.68 * S]
    ], 12);
    const barrelX = Math.min(L.pierCenterX + L.pierW * 0.18, L.plinthW * 0.5 - 0.36 * S);
    const barrelZ = Math.min(L.pierD * 0.5 + 0.34 * S, L.plinthD * 0.5 - 0.36 * S);
    const cargoBarrel = makeMesh('harbor_cargo_barrel', barrelGeo, matTimber);
    cargoBarrel.position.set(barrelX, L.plinthH - 0.01 * S, barrelZ);
    animGroup.add(cargoBarrel);
    barrelGeo.dispose();

    // Rear Cargo Hoist Beam (Back-3/4 Storytelling Detail)
    const hoistY = galleryBaseY + L.galleryH - 0.22 * S;
    const hoistX = -L.galleryW * 0.26;
    makeStrutBetween('rear_hoist_beam', [hoistX, hoistY, -(L.galleryD * 0.44)], [hoistX, hoistY, -(L.galleryD * 0.5 + 0.72 * S)], 0.07 * S, matDarkTimber, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('rear_hoist_brace', [hoistX, hoistY - 0.48 * S, -(L.galleryD * 0.46)], [hoistX, hoistY, -(L.galleryD * 0.5 + 0.44 * S)], 0.045 * S, matDarkTimber, { parent: animGroup, embed: 0.03 * S });
    const pulleyWheel = makeMesh('rear_hoist_pulley', makeRoundedBox(0.14 * S, 0.20 * S, 0.20 * S, 0.04 * S, 1, 2.5), matIron);
    pulleyWheel.position.set(hoistX, hoistY - 0.12 * S, -(L.galleryD * 0.5 + 0.60 * S));
    animGroup.add(pulleyWheel);

    // 9. Optional Asymmetric Beacon Watchtower Cupola, Skinned Flag & Twin-Chain Hanging Sign
    if (hasWatchtowerAndSign) {
        const towerX = L.galleryW * 0.30;
        const towerZ = -0.14 * S;
        const towerBaseY = roofBaseY + 0.15 * S;
        const towerShaftH = L.pitchH + 0.78 * S;
        const towerShaft = markNamedPart(makeMesh('harbor_watchtower_shaft', makeRoundedBox(1.16 * S, towerShaftH, 1.16 * S, 0.07 * S, 2, 2.45, 0.90), matStone));
        towerShaft.position.set(towerX, towerBaseY + towerShaftH * 0.5, towerZ);
        animGroup.add(towerShaft);

        const deckY = towerBaseY + towerShaftH;
        const towerDeck = makeMesh('watchtower_deck', makeRoundedBox(1.36 * S, 0.16 * S, 1.36 * S, 0.04 * S, 2, 2.5), matDarkTimber);
        towerDeck.position.set(towerX, deckY + 0.06 * S, towerZ);
        animGroup.add(towerDeck);

        const lanternH = 0.72 * S;
        const beaconCore = markNamedPart(makeMesh('beacon_core', makeRoundedBox(0.62 * S, lanternH - 0.08 * S, 0.62 * S, 0.08 * S, 2, 2.5), matGlow, false));
        beaconCore.position.set(towerX, deckY + 0.12 * S + lanternH * 0.5, towerZ);
        animGroup.add(beaconCore);

        const mullionOff = 0.44 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(`beacon_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [towerX + sx * mullionOff, deckY + 0.12 * S, towerZ + sz * mullionOff],
                    [towerX + sx * mullionOff, deckY + 0.12 * S + lanternH + 0.04 * S, towerZ + sz * mullionOff],
                    0.04 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
            }
        }

        const capY = deckY + 0.12 * S + lanternH;
        const capGeo = makeLatheProfile([[0, 0], [0.88 * S, 0.02 * S], [0.58 * S, 0.34 * S], [0.16 * S, 0.66 * S], [0, 0.76 * S]], 8);
        const towerCap = markNamedPart(makeMesh('watchtower_cap_roof', capGeo, matRoof));
        towerCap.position.set(towerX, capY, towerZ);
        animGroup.add(towerCap);
        capGeo.dispose();

        const mastTopY = capY + 1.56 * S;
        makeStrutBetween('watchtower_flag_mast', [towerX, capY + 0.62 * S, towerZ], [towerX, mastTopY, towerZ], 0.028 * S, matBrass, { parent: animGroup, embed: 0.04 * S });
        const finialBall = makeMesh('watchtower_finial', makeRoundedBox(0.12 * S, 0.12 * S, 0.12 * S, 0.05 * S, 2, 2.5), matBrass);
        finialBall.position.set(towerX, mastTopY + 0.04 * S, towerZ);
        animGroup.add(finialBall);

        const flagMount = makeGroup('flag_mast_mount');
        flagMount.position.set(towerX, mastTopY - 0.16 * S, towerZ);
        animGroup.add(flagMount);
        const flagGeo = makeSubdividedSheet(0.38 * S, 0.88 * S, 0.028 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.35, pleatAmp: 0.035 * S, pleatCount: 2, centered: false
        });
        flagGeo.rotateZ(Math.PI * 0.5);
        const flagRig = bindAutoSkinByAxis('harbor_pennant_flag', flagGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagMount, ignoreGroundAlign: true
        });
        flagRig.mesh.receiveShadow = false;
        flagGeo.dispose();

        // Twin-Chain Hanging Harbor Signboard on Front Right Pier
        const signX = -L.pierCenterX;
        const signBracketY = pierBaseY + 2.02 * S;
        const signZ = L.pierD * 0.5 + 0.32 * S;
        makeStrutBetween('harbor_sign_bracket', [signX, signBracketY, L.pierD * 0.5 - 0.04 * S], [signX, signBracketY, signZ + 0.24 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('harbor_sign_board', makeRoundedBox(0.76 * S, 0.54 * S, 0.10 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, signBracketY - 0.44 * S, signZ);
        animGroup.add(signBoard);
        for (const dx of [-0.22 * S, 0.22 * S]) {
            makeStrutBetween(`harbor_sign_chain_${dx > 0 ? 'l' : 'r'}`,
                [signX + dx, signBracketY, signZ],
                [signX + dx, signBracketY - 0.18 * S, signZ],
                0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const compassDecalMat = makeCanvasDecal('mat_harbor_sign_compass', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.darkTimber, primaryColor: '#E6B84C', accentColor: pal.roof });
        }, { width: 512, height: 512, roughness: 0.38, metalness: 0.14, clipCircle: true });
        mountSurfaceDecal('harbor_sign_decal_f', signBoard, compassDecalMat, [0.42 * S, 0.42 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('harbor_sign_decal_b', signBoard, compassDecalMat, [0.42 * S, 0.42 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup });
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.pierCenterX, pierBaseY + 1.48 * S, L.pierD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierL, { name: 'col_harbor_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierR, { name: 'col_harbor_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([upperGallery, roofMesh], { name: 'col_harbor_upper_gallery', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}