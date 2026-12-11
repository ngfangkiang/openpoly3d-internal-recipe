// Asset: fleshy_demonic_wall_pillar | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m seamless demonic basalt wall with pulsing fleshy sinew pillar, helical tendons,
// optional rib-cage bone spurs, and glowing ocular shrine core.

export const meta = {
    id: 'fleshy_demonic_wall_pillar',
    name: 'Fleshy Demonic Wall Pillar',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'demonic_shrine', 'wall_pillar'],
    sceneTags: ['dungeon', 'demonic', 'flesh', 'pillar', 'wall', 'modular', 'horror', 'dark_fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_sinew', options: ['crimson_sinew', 'abyssal_bile', 'obsidian_marrow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        pillarGirth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasRibCageSpines: { type: 'boolean', group: 'structure', default: true },
        hasBrazierEyes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crimson Sinew Pillar',
            values: { colorway: 'crimson_sinew', accentColor: '', wallHeight: 3.0, pillarGirth: 0.36, hasRibCageSpines: true, hasBrazierEyes: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Stripped Flesh Column',
            values: { colorway: 'crimson_sinew', accentColor: '', wallHeight: 2.6, pillarGirth: 0.28, hasRibCageSpines: false, hasBrazierEyes: false, nightMode: false }
        },
        grand_max: {
            label: 'Obsidian Marrow Monolith',
            values: { colorway: 'obsidian_marrow', accentColor: '', wallHeight: 3.4, pillarGirth: 0.44, hasRibCageSpines: true, hasBrazierEyes: true, nightMode: false }
        },
        night_or_state: {
            label: 'Awakened Abyssal Night',
            values: { colorway: 'crimson_sinew', accentColor: '#FF3B6B', wallHeight: 3.0, pillarGirth: 0.40, hasRibCageSpines: true, hasBrazierEyes: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Abyssal Bile Ribbed Wall',
            values: { colorway: 'abyssal_bile', accentColor: '#3FB950', wallHeight: 3.2, pillarGirth: 0.32, hasRibCageSpines: true, hasBrazierEyes: false, nightMode: false }
        }
    },
    relatedAssets: ['fleshy_demonic_arch_gate', 'demonic_bone_brazier', 'abyssal_flesh_floor_tile', 'cursed_iron_shackle_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_sinew', 'abyssal_bile', 'obsidian_marrow'], 'crimson_sinew');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const pillarGirth = clamp(options.pillarGirth, 0.28, 0.44, 0.36);
    const hasRibCageSpines = options.hasRibCageSpines !== undefined ? Boolean(options.hasRibCageSpines) : true;
    const hasBrazierEyes = options.hasBrazierEyes !== undefined ? Boolean(options.hasBrazierEyes) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, pillarGirth, hasRibCageSpines, hasBrazierEyes, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crimson_sinew: {
            stone: '#48454E', trim: '#322E38', flesh: '#8C333F', tendon: '#5B1D29',
            bone: '#D6C8B0', iron: '#343942', glow: '#FF4B2B'
        },
        abyssal_bile: {
            stone: '#3D4846', trim: '#293230', flesh: '#5A6940', tendon: '#38462A',
            bone: '#C7C4A8', iron: '#2F363B', glow: '#4CE062'
        },
        obsidian_marrow: {
            stone: '#343640', trim: '#22242C', flesh: '#6E2B48', tendon: '#44182D',
            bone: '#DDD2C0', iron: '#3B3F4A', glow: '#FF8A2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_sinew;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPillar = pillarGirth;
    const dadoH = 0.44;
    const corniceH = 0.24;
    const shaftY0 = dadoH + 0.04;
    const shaftY1 = wallHeight - corniceH - 0.04;
    const pillarCenterZ = 0.14;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        corniceH,
        rPillar,
        shaftY0,
        shaftY1,
        shaftH: shaftY1 - shaftY0,
        pillarCenterZ,
        pillarFrontZ: pillarCenterZ + rPillar,
        alcoveX: 0.68,
        alcoveW: 0.46,
        alcoveH: Math.max(1.25, wallHeight - dadoH - corniceH - 0.46),
        eyeY: shaftY0 + (shaftY1 - shaftY0) * 0.68,
        rEye: rPillar * 0.28,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_demon_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_demon_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matFlesh = makeMat('mat_demon_flesh', 'organic_skin', {
        color: pal.flesh, roughness: 0.44, metalness: 0.04,
        microKind: 'hide_wrinkle', aoMode: 'warm', aoYRange: [0, L.wallH]
    });
    const matTendon = makeMat('mat_demon_tendon', 'organic_skin', {
        color: pal.tendon, roughness: 0.36, metalness: 0.06,
        microKind: 'hide_wrinkle', aoMode: 'warm', aoYRange: [0, L.wallH]
    });
    const matBone = makeMat('mat_demon_bone', 'secondary_trim', {
        color: pal.bone, roughness: 0.64, metalness: 0.03, microKind: 'horn_bone'
    });
    const matIron = makeMat('mat_demon_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_demon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_demon_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#241E28';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.62, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a0 = (i * Math.PI) / 3 - Math.PI * 0.5;
            const a1 = ((i + 2) * Math.PI) / 3 - Math.PI * 0.5;
            ctx.moveTo(cx + Math.cos(a0) * rOuter * 0.84, cy + Math.sin(a0) * rOuter * 0.84);
            ctx.lineTo(cx + Math.cos(a1) * rOuter * 0.84, cy + Math.sin(a1) * rOuter * 0.84);
        }
        ctx.stroke();

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOuter * 0.14, rOuter * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#190E14';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOuter * 0.045, rOuter * 0.24, 0, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.18,
        alphaTest: 0.35,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_sinew;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_demon_stone) matByName.mat_demon_stone.color.set(p.stone);
        if (matByName.mat_demon_trim) matByName.mat_demon_trim.color.set(p.trim);
        if (matByName.mat_demon_flesh) matByName.mat_demon_flesh.color.set(p.flesh);
        if (matByName.mat_demon_tendon) matByName.mat_demon_tendon.color.set(p.tendon);
        if (matByName.mat_demon_bone) matByName.mat_demon_bone.color.set(p.bone);
        if (matByName.mat_demon_iron) matByName.mat_demon_iron.color.set(p.iron);
        if (matByName.mat_demon_glow) {
            matByName.mat_demon_glow.color.set(g);
            setDayEmissive(matByName.mat_demon_glow, g, 0.42);
            setNightEmissive(matByName.mat_demon_glow, g, 1.65);
        }
        if (matByName.mat_demon_sigil) {
            setDayEmissive(matByName.mat_demon_sigil, g, 0.25);
            setNightEmissive(matByName.mat_demon_sigil, g, 1.15);
        }
    });

    // 1. Seamless 2.0m 3-Tier Basalt Wall (flat X mating faces, non-overlapping vertical tiers)
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.044, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const midWallH = L.wallH - L.dadoH - L.corniceH;
    const mainWall = markNamedPart(makeMesh(
        'wall_slab_main',
        makeRoundedBox(L.wallW, midWallH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    mainWall.position.set(0, L.dadoH + midWallH * 0.5, 0);
    animGroup.add(mainWall);

    const corniceCap = markNamedPart(makeMesh(
        'wall_cornice_cap',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.068, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    corniceCap.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceCap);

    // Top-down architectural coping ridge (inboard of x = +/-0.998)
    const copingRidge = markNamedPart(makeMesh(
        'wall_top_coping_ridge',
        bakeConvexEdgeHighlight(makeRoundedBox(1.84, 0.065, 0.14, 0.012, 1, 2.5)),
        matStone
    ));
    copingRidge.position.set(0, L.wallH + 0.018, -0.02);
    animGroup.add(copingRidge);

    // 2. Flanking Front & Rear Recessed Alcoves (proud recess planes, zero Z-fighting)
    const alcoveCenterY = L.dadoH + midWallH * 0.52;
    const frontAlcoveGeo = makeRecessedPanel(L.alcoveW, L.alcoveH, 0.11, 0.065, 0.06, 0.012, { upAxis: '+z' });
    const rearAlcoveGeo = makeRecessedPanel(L.alcoveW * 0.92, L.alcoveH * 0.88, 0.10, 0.06, 0.05, 0.010, { upAxis: '-z' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fAlcove = markNamedPart(makeMesh(`wall_alcove_${tag}`, frontAlcoveGeo, matTrim));
        fAlcove.position.set(sgn * L.alcoveX, alcoveCenterY, L.wallD * 0.5 + 0.032);
        animGroup.add(fAlcove);

        const rAlcove = makeMesh(`wall_back_alcove_${tag}`, rearAlcoveGeo, matTrim);
        rAlcove.position.set(sgn * L.alcoveX, alcoveCenterY, -(L.wallD * 0.5 + 0.028));
        animGroup.add(rAlcove);
    }
    frontAlcoveGeo.dispose();
    rearAlcoveGeo.dispose();

    // Anti-tiling protruding ashlar stones (front & back, strictly inboard)
    const ashlarSpecs = [
        [-0.84, L.dadoH + 0.34, L.wallD * 0.5 + 0.008, 0.18, 0.12],
        [0.84, L.dadoH + midWallH - 0.28, L.wallD * 0.5 + 0.008, 0.18, 0.13],
        [-0.83, L.dadoH + midWallH * 0.72, -(L.wallD * 0.5 + 0.008), 0.19, 0.12],
        [0.83, L.dadoH + 0.42, -(L.wallD * 0.5 + 0.008), 0.18, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const stone = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.036, 0.008, 1, 2.4), matTrim);
        stone.position.set(ax, ay, az);
        stone.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(stone);
    }

    // 3. Central Fleshy Demonic Pillar Plinth, Sculpted Pulsing Shaft & Horned Capital
    const plinthW = L.rPillar * 2.38;
    const plinthD = L.rPillar * 1.48;
    const plinthBase = markNamedPart(makeMesh(
        'pillar_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(plinthW, L.dadoH + 0.09, plinthD, 0.018, 2, 2.5)),
        matTrim
    ));
    plinthBase.position.set(0, (L.dadoH + 0.09) * 0.5, L.pillarCenterZ + L.rPillar * 0.24);
    animGroup.add(plinthBase);

    const plinthPlate = markNamedPart(makeMesh(
        'pillar_plinth_sigil_plate',
        makeRoundedBox(plinthW * 0.62, L.dadoH * 0.74, 0.06, 0.010, 1, 2.6),
        matStone
    ));
    plinthPlate.position.set(0, L.dadoH * 0.52, L.pillarCenterZ + L.rPillar * 0.24 + plinthD * 0.5 + 0.014);
    animGroup.add(plinthPlate);

    const sigilSize = Math.min(plinthW * 0.48, L.dadoH * 0.60);
    mountSurfaceDecal('pillar_rune_decal', plinthPlate, matSigilDecal, [sigilSize, sigilSize], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Organic pulsing fleshy shaft via watertight LatheProfile
    const lathePts = [[0, L.shaftY0 - 0.04]];
    const rings = 18;
    for (let i = 0; i <= rings; i++) {
        const t = i / rings;
        const y = L.shaftY0 - 0.04 + t * (L.shaftH + 0.08);
        const bulge = 1.0
            + 0.14 * Math.sin(t * Math.PI * 2.0 + 0.4)
            + 0.07 * Math.cos(t * Math.PI * 5.0)
            - 0.12 * Math.sin(t * Math.PI);
        const endTuck = (i === 0 || i === rings) ? 0.86 : 1.0;
        lathePts.push([L.rPillar * bulge * endTuck, y]);
    }
    lathePts.push([0, L.shaftY1 + 0.04]);

    const fleshShaftGeo = makeLatheProfile(lathePts, 18, [1.0, 1.0, 0.92], 55);
    const fleshShaft = markNamedPart(makeMesh('pillar_flesh_core', fleshShaftGeo, matFlesh));
    fleshShaft.position.set(0, 0, L.pillarCenterZ);
    animGroup.add(fleshShaft);

    // Rear spinal fleshy buttress for strong back_34 silhouette
    const backSpinePts = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const y = L.dadoH * 0.6 + t * (L.wallH - L.dadoH * 0.6 - L.corniceH * 0.4);
        const z = -(L.wallD * 0.5 + 0.045 + 0.032 * Math.sin(t * Math.PI));
        backSpinePts.push([0, y, z]);
    }
    const backSpineRadii = [0.14, 0.12, 0.11, 0.125, 0.11, 0.12, 0.115, 0.13, 0.15];
    const backSpine = markNamedPart(makeMesh(
        'pillar_back_spine',
        makeTaperedTube(backSpinePts, backSpineRadii, 16, 10),
        matTendon
    ));
    animGroup.add(backSpine);

    // Back spinal bone vertebrae plates
    for (let i = 0; i < 5; i++) {
        const t = 0.16 + i * 0.17;
        const vy = L.shaftY0 + t * L.shaftH;
        const vertebra = makeMesh(
            `pillar_back_vertebra_${i + 1}`,
            bakeConvexEdgeHighlight(makeBeveledExtrude(
                [[-0.085, 0.042], [0.085, 0.042], [0.052, -0.048], [-0.052, -0.048]],
                0.08, 0.010, { axis: 'z', cornerRadius: 0.010 }
            )),
            matBone
        );
        vertebra.position.set(0, vy, -(L.wallD * 0.5 + 0.115));
        animGroup.add(vertebra);
    }

    // Capital crown framing top of fleshy pillar
    const capitalCrown = markNamedPart(makeMesh(
        'pillar_capital_crown',
        bakeConvexEdgeHighlight(makeBeveledExtrude(
            [
                [-plinthW * 0.56, L.corniceH * 0.62],
                [plinthW * 0.56, L.corniceH * 0.62],
                [plinthW * 0.42, -L.corniceH * 0.62],
                [-plinthW * 0.42, -L.corniceH * 0.62]
            ],
            plinthD * 1.12, 0.016, { axis: 'z', cornerRadius: 0.016 }
        )),
        matTrim
    ));
    capitalCrown.position.set(0, L.wallH - L.corniceH * 0.52, L.pillarCenterZ + L.rPillar * 0.26);
    animGroup.add(capitalCrown);

    // 4. Helical Muscle Tendons & Forged Iron Binding Collars
    for (let k = 0; k < 4; k++) {
        const startAng = -Math.PI * 0.42 + k * (Math.PI * 0.28);
        const dir = k % 2 === 0 ? 1 : -1;
        const pts = [];
        const rads = [];
        for (let s = 0; s <= 10; s++) {
            const t = s / 10;
            const y = L.shaftY0 - 0.03 + t * (L.shaftH + 0.06);
            const ang = startAng + dir * t * Math.PI * 0.72;
            const rSurf = L.rPillar * (0.94 + 0.12 * Math.sin(t * Math.PI * 2.0 + 0.4));
            pts.push([
                Math.sin(ang) * rSurf,
                y,
                L.pillarCenterZ + Math.cos(ang) * rSurf * 0.90
            ]);
            rads.push(L.rPillar * (0.14 + 0.05 * Math.sin(t * Math.PI * 3.0)));
        }
        const tendon = markNamedPart(makeMesh(`pillar_tendon_${k + 1}`, makeTaperedTube(pts, rads, 18, 8), matTendon));
        animGroup.add(tendon);
    }

    // Twin forged iron binding collars + oversized rivets
    const collarYs = [L.shaftY0 + L.shaftH * 0.14, L.shaftY0 + L.shaftH * 0.86];
    const rivetGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));
    for (let ci = 0; ci < collarYs.length; ci++) {
        const cy = collarYs[ci];
        const tag = ci === 0 ? 'bot' : 'top';
        const collarR = L.rPillar * 1.07;
        const collarPts = [];
        for (let a = 0; a <= 12; a++) {
            const ang = -Math.PI * 0.58 + (a / 12) * Math.PI * 1.16;
            collarPts.push([Math.sin(ang) * collarR, cy, L.pillarCenterZ + Math.cos(ang) * collarR * 0.92]);
        }
        const collar = markNamedPart(makeMesh(
            `pillar_iron_collar_${tag}`,
            makeTaperedTube(collarPts, 0.038, 16, 8, { profile: 'rect', aspect: 1.5 }),
            matIron
        ));
        animGroup.add(collar);

        for (const rAng of [-0.95, -0.35, 0.35, 0.95]) {
            const rv = makeMesh(`pillar_collar_rivet_${tag}_${rAng > 0 ? 'l' : 'r'}_${Math.abs(Math.round(rAng * 10))}`, rivetGeo, matIron);
            rv.position.set(
                Math.sin(rAng) * (collarR + 0.032),
                cy,
                L.pillarCenterZ + Math.cos(rAng) * (collarR * 0.92 + 0.032)
            );
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    // 5. Organic Fleshy Bio-Nodes (Tertiary sculptural breakup)
    const nodeAnchors = [
        [-0.36, 0.30, 0.072], [0.42, 0.44, 0.068], [-0.48, 0.62, 0.064],
        [0.34, 0.78, 0.070], [-0.22, 0.50, 0.058], [0.55, 0.24, 0.062]
    ];
    for (let ni = 0; ni < nodeAnchors.length; ni++) {
        const [ang, tY, rNode] = nodeAnchors[ni];
        const ny = L.shaftY0 + tY * L.shaftH;
        const rBase = L.rPillar * 0.96;
        const blob = makeMesh(
            `pillar_bio_node_${ni + 1}`,
            makeSmoothBlob(rNode, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.6, scaleX: 1.0, scaleY: 1.22, scaleZ: 0.85, seed: 19 + ni * 7 }),
            ni % 2 === 0 ? matTendon : matFlesh
        );
        blob.position.set(
            Math.sin(ang) * rBase,
            ny,
            L.pillarCenterZ + Math.cos(ang) * rBase * 0.90
        );
        animGroup.add(blob);
    }

    // 6. Optional Structure Knob 1: Demonic Rib-Cage Bone Spurs & Capital Horns
    if (hasRibCageSpines) {
        const ribLevels = [0.26, 0.40, 0.54, 0.72];
        for (let ri = 0; ri < ribLevels.length; ri++) {
            const ry = L.shaftY0 + ribLevels[ri] * L.shaftH;
            const ribSpread = L.rPillar * (1.28 + 0.14 * Math.sin(ri * 0.9));
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const ribPts = [
                    [sgn * L.rPillar * 0.45, ry + 0.04, L.pillarCenterZ - 0.02],
                    [sgn * ribSpread * 0.88, ry + 0.02, L.pillarCenterZ + L.rPillar * 0.52],
                    [sgn * ribSpread, ry - 0.05, L.pillarCenterZ + L.rPillar * 1.02],
                    [sgn * ribSpread * 0.56, ry - 0.10, L.pillarCenterZ + L.rPillar * 1.24]
                ];
                const rib = markNamedPart(makeMesh(
                    `pillar_rib_${tag}_${ri + 1}`,
                    makeTaperedTube(ribPts, [0.048, 0.042, 0.030, 0.012], 12, 7),
                    matBone
                ));
                animGroup.add(rib);
            }
        }

        // Upward-curving demonic capital horns (strictly inside x in [-0.95, +0.95])
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hornPts = [
                [sgn * plinthW * 0.34, L.wallH - L.corniceH * 0.58, L.pillarCenterZ + L.rPillar * 0.42],
                [sgn * Math.min(0.76, plinthW * 0.62), L.wallH - L.corniceH * 0.25, L.pillarCenterZ + L.rPillar * 0.72],
                [sgn * Math.min(0.84, plinthW * 0.70), L.wallH + 0.14, L.pillarCenterZ + L.rPillar * 0.60],
                [sgn * Math.min(0.72, plinthW * 0.58), L.wallH + 0.30, L.pillarCenterZ + L.rPillar * 0.44]
            ];
            const horn = markNamedPart(makeMesh(
                `pillar_crown_horn_${tag}`,
                makeTaperedTube(hornPts, [0.068, 0.052, 0.032, 0.010], 14, 8),
                matBone
            ));
            animGroup.add(horn);
        }
    }

    // 7. Optional Structure Knob 2: Central Demonic Eye Core & Flanking Alcove Braziers/Chains
    if (hasBrazierEyes) {
        const eyeZ = L.pillarCenterZ + L.rPillar * 0.90;
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.eyeY, eyeZ], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-24, 24] },
            idleMotion: { bobAmpMeters: 0.008, bobHz: 0.65 }
        }));

        const eyeOrb = markNamedPart(makeMesh(
            'pillar_eye_orb',
            makeSmoothBlob(L.rEye, { wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 0.88, scaleY: 1.18, scaleZ: 0.72, seed: 5 }),
            matGlow,
            false
        ));
        corePivot.add(eyeOrb);

        const eyePupil = makeMesh(
            'pillar_eye_pupil',
            makeRoundedBox(L.rEye * 0.26, L.rEye * 1.38, L.rEye * 0.44, 0.006, 1, 2.4),
            matIron,
            false
        );
        eyePupil.position.set(0, 0, L.rEye * 0.52);
        corePivot.add(eyePupil);

        // Upper & lower fleshy eyelids framing the demonic eye
        for (const sgn of [-1, 1]) {
            const lidTag = sgn > 0 ? 'top' : 'bot';
            const lidPts = [
                [-L.rEye * 1.45, 0, -0.02],
                [-L.rEye * 0.70, sgn * L.rEye * 1.18, 0.04],
                [0, sgn * L.rEye * 1.42, 0.06],
                [L.rEye * 0.70, sgn * L.rEye * 1.18, 0.04],
                [L.rEye * 1.45, 0, -0.02]
            ];
            const lid = makeMesh(`pillar_eye_lid_${lidTag}`, makeTaperedTube(lidPts, [0.022, 0.036, 0.040, 0.036, 0.022], 12, 7), matTendon);
            lid.position.set(0, L.eyeY, eyeZ);
            animGroup.add(lid);
        }

        // Flanking alcove iron braziers, glowing embers & hanging chain loops
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.alcoveX;
            const by = alcoveCenterY - L.alcoveH * 0.24;
            const bz = L.wallD * 0.5 + 0.095;

            const bowl = markNamedPart(makeMesh(
                `alcove_brazier_${tag}`,
                makeLatheProfile([[0, -0.06], [0.042, -0.06], [0.095, 0.02], [0.105, 0.055], [0.072, 0.055], [0, 0.015]], 10),
                matIron
            ));
            bowl.position.set(bx, by, bz);
            animGroup.add(bowl);

            const ember = makeMesh(`alcove_ember_${tag}`, emberGeo, matGlow, false);
            ember.position.set(bx, by + 0.072, bz);
            animGroup.add(ember);

            const chainPts = [
                [bx - sgn * 0.14, alcoveCenterY + L.alcoveH * 0.36, L.wallD * 0.5 + 0.055],
                [bx, alcoveCenterY + L.alcoveH * 0.16, L.wallD * 0.5 + 0.105],
                [bx + sgn * 0.14, alcoveCenterY + L.alcoveH * 0.34, L.wallD * 0.5 + 0.055]
            ];
            const chain = makeMesh(`alcove_chain_${tag}`, makeTaperedTube(chainPts, 0.018, 12, 6), matIron);
            animGroup.add(chain);
        }
        emberGeo.dispose();
    }

    // 8. Modular 2m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH * 0.52, L.pillarFrontZ + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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