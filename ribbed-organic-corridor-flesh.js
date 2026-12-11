// Asset: ribbed_organic_corridor_flesh | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: #12 modular_2m_kit (2.000m locked X-grid corridor) | Rig: static_diorama
// Sculpted calcified ribcage vault over striated fleshy membrane walls, floor spine & bio-sacs.

export const meta = {
    id: 'ribbed_organic_corridor_flesh',
    name: 'Ribbed Organic Corridor Flesh',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_corridor', 'tiling_wall'],
    sceneTags: ['dungeon', 'organic', 'corridor', 'flesh', 'ribbed', 'bio', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_viscera', options: ['crimson_viscera', 'chitin_hive', 'necrotic_bile'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        ribCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBioSacs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Viscera Corridor', values: { colorway: 'crimson_viscera', accentColor: '', wallHeight: 3.0, ribCount: 3, hasBioSacs: true, nightMode: false } },
        compact_min: { label: 'Low Bare Rib Tunnel', values: { colorway: 'crimson_viscera', accentColor: '', wallHeight: 2.6, ribCount: 2, hasBioSacs: false, nightMode: false } },
        grand_max: { label: 'Tall Chitin Hive Vault', values: { colorway: 'chitin_hive', accentColor: '', wallHeight: 3.4, ribCount: 4, hasBioSacs: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Pulse Night', values: { colorway: 'crimson_viscera', accentColor: '#FF3B6B', wallHeight: 3.2, ribCount: 3, hasBioSacs: true, nightMode: true } },
        alt_silhouette: { label: 'Necrotic Bile Spine', values: { colorway: 'necrotic_bile', accentColor: '#56E39F', wallHeight: 2.8, ribCount: 4, hasBioSacs: false, nightMode: false } }
    },
    relatedAssets: ['organic_flesh_corridor_corner', 'pulsing_bio_sphincter_gate', 'ribbed_flesh_chamber_pillar', 'bioluminescent_spore_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        makeLoftSurface, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_viscera', 'chitin_hive', 'necrotic_bile'], 'crimson_viscera');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const ribCount = clampInt(options.ribCount, 2, 4, 3);
    const hasBioSacs = options.hasBioSacs !== undefined ? Boolean(options.hasBioSacs) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, ribCount, hasBioSacs, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_viscera: {
            flesh: '#8C3B44', muscle: '#63232C', bone: '#D6C5A9',
            chitin: '#4A262D', mucus: '#B84A58', bio: '#FF9E2C'
        },
        chitin_hive: {
            flesh: '#6E4B5A', muscle: '#4C2F3E', bone: '#C9B99B',
            chitin: '#342632', mucus: '#7C5874', bio: '#00E5FF'
        },
        necrotic_bile: {
            flesh: '#5E6846', muscle: '#3E482E', bone: '#C4BC9A',
            chitin: '#2E3626', mucus: '#6F8A44', bio: '#56E39F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_viscera;
    const bioHex = resolveHex(accentColor, pal.bio);

    const L = strictLayout({
        corridorL: 2.0,
        corridorW: 2.0,
        wallH: wallHeight,
        floorH: 0.18,
        wallD: 0.24,
        wallCenterZ: 0.80,
        wallInnerZ: 0.68,
        wallOuterZ: 0.92,
        dadoH: 0.44,
        wallTopY: wallHeight * 0.62,
        archRise: wallHeight * 0.34,
        crownY: wallHeight - 0.12,
        ribCount,
        hasBioSacs: hasBioSacs ? 1 : 0,
        rRibBase: 0.072,
        rRibMid: 0.056,
        rRibCrown: 0.048,
        rTendon: 0.022,
        rSac: 0.095
    });

    const matFlesh = makeMat('mat_corridor_flesh', 'organic_skin', {
        color: pal.flesh, roughness: 0.56, metalness: 0.04,
        microTexture: true, microKind: 'hide_wrinkle', aoMode: 'warm', aoYRange: [0, L.wallH]
    });
    const matMuscle = makeMat('mat_corridor_muscle', 'secondary_trim', {
        color: pal.muscle, roughness: 0.44, metalness: 0.06,
        microTexture: true, microKind: 'hide_wrinkle', aoMode: 'warm', aoYRange: [0, L.wallH]
    });
    const matBone = makeMat('mat_corridor_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'horn_bone', aoMode: 'warm', aoYRange: [0, L.wallH]
    });
    const matChitin = makeMat('mat_corridor_chitin', 'metal_hardware', {
        color: pal.chitin, roughness: 0.26, metalness: 0.48, hdrMetalness: 0.72,
        microTexture: true, microKind: 'scales', aoMode: 'warm'
    });
    const matMucus = makeMat('mat_corridor_mucus', 'glass_clear', {
        color: pal.mucus, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.76, depthWrite: false
    });
    const matBio = makeMat('mat_corridor_bio', 'emissive_core', {
        color: bioHex, roughness: 0.14, metalness: 0.05,
        emissive: bioHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: bioHex, dayEmissiveIntensity: 0.35,
        nightEmissive: bioHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matBio, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.22] });

    const matVeinDecal = makeCanvasDecal('mat_corridor_vein_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B1118';
        ctx.lineCap = 'round';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.92);
        ctx.quadraticCurveTo(w * 0.44, h * 0.54, w * 0.52, h * 0.12);
        ctx.stroke();

        ctx.lineWidth = 5;
        const branches = [
            [0.50, 0.72, 0.22, 0.56],
            [0.48, 0.62, 0.80, 0.46],
            [0.49, 0.44, 0.18, 0.28],
            [0.51, 0.34, 0.82, 0.20]
        ];
        for (const [x0, y0, x1, y1] of branches) {
            ctx.beginPath();
            ctx.moveTo(w * x0, h * y0);
            ctx.quadraticCurveTo(w * ((x0 + x1) * 0.5), h * (y0 - 0.06), w * x1, h * y1);
            ctx.stroke();
        }
        ctx.fillStyle = '#D6C5A9';
        for (const [cx, cy, r] of [[0.50, 0.50, 9], [0.22, 0.56, 5], [0.80, 0.46, 5], [0.18, 0.28, 4]]) {
            ctx.beginPath();
            ctx.arc(w * cx, h * cy, r, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.48, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_viscera;
        const bHex = rHex(applied.accentColor, p.bio);
        if (matByName.mat_corridor_flesh) matByName.mat_corridor_flesh.color.set(p.flesh);
        if (matByName.mat_corridor_muscle) matByName.mat_corridor_muscle.color.set(p.muscle);
        if (matByName.mat_corridor_bone) matByName.mat_corridor_bone.color.set(p.bone);
        if (matByName.mat_corridor_chitin) matByName.mat_corridor_chitin.color.set(p.chitin);
        if (matByName.mat_corridor_mucus) matByName.mat_corridor_mucus.color.set(p.mucus);
        if (matByName.mat_corridor_bio) {
            matByName.mat_corridor_bio.color.set(bHex);
            setDayEmissive(matByName.mat_corridor_bio, bHex, 0.35);
            setNightEmissive(matByName.mat_corridor_bio, bHex, 1.65);
        }
    });

    const smoothVal = roleProfile.smoothness || 2.4;

    // 1. Primary 2.000m Locked Floor & Side Flesh Walls (flat X mating faces)
    const floorBase = markNamedPart(makeMesh(
        'corridor_floor_base',
        makeRoundedBox(L.corridorL, L.floorH, L.corridorW, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matFlesh
    ));
    floorBase.position.set(0, L.floorH * 0.5, 0);
    animGroup.add(floorBase);

    const mucusChannel = markNamedPart(makeMesh(
        'corridor_floor_mucus_channel',
        makeRoundedBox(L.corridorL - 0.012, 0.014, 0.62, 0.006, { segments: 1, smoothness: 2.5 }),
        matMucus,
        false
    ));
    mucusChannel.position.set(0, L.floorH + 0.005, 0);
    animGroup.add(mucusChannel);

    const wallShaftH = L.wallTopY - L.floorH;
    const wallGeo = makeRoundedBox(L.corridorL, wallShaftH, L.wallD, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const wallFront = markNamedPart(makeMesh('corridor_wall_front', wallGeo, matFlesh));
    wallFront.position.set(0, L.floorH + wallShaftH * 0.5, L.wallCenterZ);
    const wallBack = markNamedPart(makeMesh('corridor_wall_back', wallGeo, matFlesh));
    wallBack.position.set(0, L.floorH + wallShaftH * 0.5, -L.wallCenterZ);
    animGroup.add(wallFront, wallBack);
    wallGeo.dispose();

    // 2. Seamless Vaulted Fleshy Ceiling Membrane (exact flat X = +/-1.000 mating ends)
    const archSteps = lodSeg(10, 6);
    const vaultProfile = [];
    for (let i = 0; i <= archSteps; i++) {
        const a = Math.PI * (i / archSteps);
        const zOut = Math.cos(a) * L.wallOuterZ;
        const yOut = Math.sin(a) * (L.archRise + 0.16);
        vaultProfile.push([zOut, yOut]);
    }
    for (let i = archSteps; i >= 0; i--) {
        const a = Math.PI * (i / archSteps);
        const zIn = Math.cos(a) * L.wallInnerZ;
        const yIn = Math.sin(a) * L.archRise;
        vaultProfile.push([zIn, yIn]);
    }
    const vaultGeo = makeLoftSurface(
        [[-L.corridorL * 0.5, L.wallTopY - 0.02, 0], [0, L.wallTopY - 0.02, 0], [L.corridorL * 0.5, L.wallTopY - 0.02, 0]],
        [{ t: 0, profile: vaultProfile }, { t: 0.5, profile: vaultProfile }, { t: 1, profile: vaultProfile }],
        { tubularSeg: 4, radialSeg: vaultProfile.length, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const vaultMesh = markNamedPart(makeMesh('corridor_vault_membrane', vaultGeo, matFlesh));
    animGroup.add(vaultMesh);
    vaultGeo.dispose();

    const dorsalCord = markNamedPart(makeMesh(
        'corridor_dorsal_cord',
        makeRoundedBox(L.corridorL, 0.12, 0.24, 0.018, { segments: 1, smoothness: 2.3, flatAxes: ['x'] }),
        matMuscle
    ));
    dorsalCord.position.set(0, L.wallTopY + L.archRise + 0.10, 0);
    animGroup.add(dorsalCord);

    // 3. Lower Muscle Dado Plinths & Floor Curbs (inset in X <= 0.992 for zero Z-fighting)
    const dadoGeo = makeRoundedBox(L.corridorL - 0.016, L.dadoH, L.wallD + 0.052, 0.016, { segments: 1, smoothness: 2.3 });
    const curbGeo = makeRoundedBox(L.corridorL - 0.016, 0.10, 0.16, 0.016, { segments: 1, smoothness: 2.2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const dado = markNamedPart(makeMesh(`corridor_dado_${tag}`, dadoGeo, matMuscle));
        dado.position.set(0, L.floorH + L.dadoH * 0.5 - 0.02, sgn * L.wallCenterZ);
        const curb = makeMesh(`corridor_floor_curb_${tag}`, curbGeo, matMuscle);
        curb.position.set(0, L.floorH + 0.04, sgn * (L.wallInnerZ - 0.04));
        animGroup.add(dado, curb);
    }
    dadoGeo.dispose();
    curbGeo.dispose();

    // 4. Exterior Recessed Tissue Alcoves & Crossing Sinew Struts
    const bayPositionsX = [-0.54, 0.54];
    const bayY = L.floorH + L.dadoH + (wallShaftH - L.dadoH) * 0.48;
    const bayH = Math.max(0.56, (wallShaftH - L.dadoH) * 0.72);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const faceDir = sgn > 0 ? '+z' : '-z';
        const bayGeo = makeRecessedPanel(0.54, bayH, 0.075, 0.055, 0.042, 0.010, { face: faceDir });
        for (let i = 0; i < bayPositionsX.length; i++) {
            const bx = bayPositionsX[i];
            const bay = markNamedPart(makeMesh(`corridor_membrane_bay_${tag}_${i + 1}`, bayGeo, matMuscle));
            bay.position.set(bx, bayY, sgn * (L.wallOuterZ + 0.028));
            animGroup.add(bay);

            const strutZ = sgn * (L.wallOuterZ + 0.052);
            const strutA = makeStrutBetween(
                `corridor_sinew_strut_${tag}_${i + 1}a`,
                [bx - 0.18, bayY - bayH * 0.34, strutZ],
                [bx + 0.18, bayY + bayH * 0.32, strutZ],
                [0.018, 0.015], matMuscle, { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
            const strutB = makeStrutBetween(
                `corridor_sinew_strut_${tag}_${i + 1}b`,
                [bx + 0.18, bayY - bayH * 0.30, strutZ],
                [bx - 0.16, bayY + bayH * 0.34, strutZ],
                [0.016, 0.014], matChitin, { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
            void strutA;
            void strutB;
        }
        bayGeo.dispose();
    }

    // 5. Arching Calcified Ribcage, Exterior Buttresses, Dorsal Vertebrae & Floor Treads
    const ribSpacing = 1.44 / L.ribCount;
    const ribStartX = -0.72 + ribSpacing * 0.5;
    const ribXs = [];
    for (let r = 0; r < L.ribCount; r++) {
        const rx = ribStartX + r * ribSpacing;
        ribXs.push(rx);
        const tiltJitter = (rand() - 0.5) * 0.04;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'f' : 'b';
            const innerPts = [
                [rx, L.floorH - 0.02, sgn * (L.wallInnerZ + 0.02)],
                [rx + tiltJitter * 0.4, L.floorH + L.dadoH * 0.85, sgn * (L.wallInnerZ - 0.04)],
                [rx + tiltJitter, L.wallTopY * 0.88, sgn * (L.wallInnerZ - 0.05)],
                [rx + tiltJitter * 0.6, L.wallTopY + L.archRise * 0.58, sgn * (L.wallInnerZ * 0.62)],
                [rx, L.wallTopY + L.archRise - 0.02, sgn * 0.06]
            ];
            const innerRibGeo = makeTaperedTube(
                innerPts,
                [L.rRibBase, L.rRibBase * 0.92, L.rRibMid, L.rRibMid * 0.90, L.rRibCrown],
                lodSeg(12, 8), lodSeg(8, 6), { capEnds: true }
            );
            const innerRib = markNamedPart(makeMesh(`rib_arch_inner_${tag}_${r + 1}`, innerRibGeo, matBone));
            animGroup.add(innerRib);
            innerRibGeo.dispose();

            const outerPts = [
                [rx, L.floorH + 0.06, sgn * (L.wallOuterZ + 0.02)],
                [rx - tiltJitter * 0.5, L.wallTopY * 0.68, sgn * (L.wallOuterZ + 0.07)],
                [rx, L.wallTopY + L.archRise * 0.44, sgn * (L.wallOuterZ * 0.78)],
                [rx, L.wallTopY + L.archRise + 0.10, sgn * 0.14]
            ];
            const outerRibGeo = makeTaperedTube(
                outerPts,
                [0.052, 0.046, 0.042, 0.036],
                lodSeg(10, 6), lodSeg(7, 6), { capEnds: true }
            );
            const outerRib = makeMesh(`rib_buttress_outer_${tag}_${r + 1}`, outerRibGeo, matBone);
            animGroup.add(outerRib);
            outerRibGeo.dispose();

            const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.13, 0.15, 0.018, 1, 2.5));
            const clasp = makeMesh(`rib_chitin_clasp_${tag}_${r + 1}`, claspGeo, matChitin);
            clasp.position.set(rx, L.floorH + L.dadoH - 0.02, sgn * (L.wallInnerZ - 0.03));
            animGroup.add(clasp);
            claspGeo.dispose();
        }

        // Dorsal Vertebral Spinous Process
        const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.08, 0.0], [0.08, 0.0], [0.055, 0.17], [0.0, 0.22], [-0.055, 0.17]],
            0.14, 0.012, { axis: 'z', cornerRadius: 0.012 }
        ));
        const spineNode = markNamedPart(makeMesh(`dorsal_vertebra_${r + 1}`, spineGeo, matBone));
        spineNode.position.set(rx, L.wallTopY + L.archRise + 0.08, 0);
        animGroup.add(spineNode);
        spineGeo.dispose();

        // Floor Cartilage Spine Tread
        const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.044, 0.56, 0.012, 1, 2.4));
        const tread = markNamedPart(makeMesh(`floor_spine_tread_${r + 1}`, treadGeo, matBone));
        tread.position.set(rx, L.floorH + 0.016, 0);
        tread.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(tread);
        treadGeo.dispose();
    }

    // 6. Bioluminescent Glandular Bio-Sacs & Draped Sinew Tendons (structure knob)
    if (hasBioSacs) {
        const sacAnchorXs = L.ribCount >= 3 ? [-0.46, 0.0, 0.46] : [-0.36, 0.36];
        for (let i = 0; i < sacAnchorXs.length; i++) {
            const sx = sacAnchorXs[i];
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'f' : 'b';
                const sacY = L.wallTopY + L.archRise * 0.26 + (i % 2 === 0 ? 0.06 : -0.05);
                const sacZ = sgn * (L.wallInnerZ - 0.08);
                const sacGeo = makeSmoothBlob(L.rSac, {
                    wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.14, freq: 2.6,
                    scaleX: 1.05, scaleY: 1.22, scaleZ: 0.82, seed: 31 + i * 7 + (sgn > 0 ? 3 : 0)
                });
                const sac = markNamedPart(makeMesh(`bio_sac_interior_${tag}_${i + 1}`, sacGeo, matBio, false));
                sac.position.set(sx, sacY, sacZ);
                animGroup.add(sac);
                sacGeo.dispose();

                const cupGeo = makeRoundedBox(0.16, 0.14, 0.08, 0.02, 1, 2.4);
                const cup = makeMesh(`bio_sac_collar_${tag}_${i + 1}`, cupGeo, matChitin);
                cup.position.set(sx, sacY + 0.02, sgn * (L.wallInnerZ - 0.01));
                animGroup.add(cup);
                cupGeo.dispose();
            }
        }

        // Exterior asymmetric bio-nodule cluster for hero 3/4 silhouette read
        const extSacPts = [
            [-0.14, L.floorH + L.dadoH + 0.22, L.wallOuterZ + 0.03, 0.072],
            [0.08, L.floorH + L.dadoH + 0.36, -L.wallOuterZ - 0.03, 0.068]
        ];
        for (let i = 0; i < extSacPts.length; i++) {
            const [ex, ey, ez, rVal] = extSacPts[i];
            const eGeo = makeSmoothBlob(rVal, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.4, scaleX: 1.1, scaleY: 1.15, scaleZ: 0.72, seed: 89 + i * 11 });
            const eMesh = makeMesh(`bio_sac_exterior_${i + 1}`, eGeo, matBio, false);
            eMesh.position.set(ex, ey, ez);
            animGroup.add(eMesh);
            eGeo.dispose();
        }

        // Draped longitudinal tendon filaments linking adjacent ribs
        for (let r = 0; r < ribXs.length - 1; r++) {
            const x0 = ribXs[r];
            const x1 = ribXs[r + 1];
            const xm = (x0 + x1) * 0.5;
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'f' : 'b';
                const tendGeo = makeTaperedTube(
                    [
                        [x0, L.wallTopY + L.archRise * 0.54, sgn * (L.wallInnerZ * 0.62)],
                        [xm, L.wallTopY + L.archRise * 0.42, sgn * (L.wallInnerZ * 0.66)],
                        [x1, L.wallTopY + L.archRise * 0.54, sgn * (L.wallInnerZ * 0.62)]
                    ],
                    [L.rTendon, L.rTendon * 0.72, L.rTendon],
                    lodSeg(8, 6), 6, { capEnds: true }
                );
                const tend = makeMesh(`corridor_tendon_drape_${tag}_${r + 1}`, tendGeo, matMuscle);
                animGroup.add(tend);
                tendGeo.dispose();
            }
        }
    }

    // 7. Surface Cellular Vein Decals on Unobstructed Mid-Wall Flesh
    mountSurfaceDecal('decal_vein_front', wallFront, matVeinDecal, [0.42, 0.72], {
        face: '+z', surfaceOffset: 0.005, offsetUV: [0, 0.16], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_vein_back', wallBack, matVeinDecal, [0.42, 0.72], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0.16], conformToSurface: 'auto'
    });

    // 8. Standard Modular Snap Sockets & Walkable Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, L.floorH + 0.03, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_corridor_floor', type: 'box', parentNode: animGroup,
        center: [0, L.floorH * 0.5, 0], halfExtents: [L.corridorL * 0.5, L.floorH * 0.5, L.corridorW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_corridor_wall_front', type: 'box', parentNode: animGroup,
        center: [0, L.floorH + wallShaftH * 0.5, L.wallCenterZ],
        halfExtents: [L.corridorL * 0.5, wallShaftH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_corridor_wall_back', type: 'box', parentNode: animGroup,
        center: [0, L.floorH + wallShaftH * 0.5, -L.wallCenterZ],
        halfExtents: [L.corridorL * 0.5, wallShaftH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_corridor_vault', type: 'box', parentNode: animGroup,
        center: [0, L.wallTopY + L.archRise + 0.04, 0],
        halfExtents: [L.corridorL * 0.5, 0.14, L.corridorW * 0.46],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}