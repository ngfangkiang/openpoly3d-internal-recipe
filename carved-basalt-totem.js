// Asset: carved_basalt_totem | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted multi-tier volcanic basalt guardian totem with recessed magma eyes, bronze collars, obsidian wings, and ceremonial brazier.
// Follows OpenPoly3D V1.0 nature_structure + static_diorama contracts (zeroed rest pose, 5-tier PBR ladder, 4-view detail).

export const meta = {
    id: 'carved_basalt_totem',
    name: 'Carved Basalt Totem',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_shrine', 'night_glow', 'equippable_sockets'],
    sceneTags: ['totem', 'basalt', 'volcanic', 'monolith', 'shrine', 'ruin', 'lava', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'ash_amber', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasWingCarvings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Magma Totem', values: { colorway: 'obsidian_magma', accentColor: '', tierCount: 3, hasWingCarvings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Waystone', values: { colorway: 'ash_amber', accentColor: '', tierCount: 2, hasWingCarvings: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Colossal Caldera Idol', values: { colorway: 'obsidian_magma', accentColor: '#FF551A', tierCount: 3, hasWingCarvings: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Awakened Ember Totem', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', tierCount: 3, hasWingCarvings: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Winged Ash Guardian', values: { colorway: 'ash_amber', accentColor: '#FF9E2C', tierCount: 2, hasWingCarvings: true, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['volcanic_obsidian_obelisk', 'molten_brazier_altar', 'basalt_archway_ruin', 'ember_guardian_golem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'ash_amber', 'abyssal_teal'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierCount = clampInt(options.tierCount, 2, 3, 3);
    const hasWingCarvings = options.hasWingCarvings !== undefined ? Boolean(options.hasWingCarvings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tierCount, hasWingCarvings, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: { basalt: '#3A3E46', ash: '#5F6672', obsidian: '#1E222A', bronze: '#C69244', cloth: '#A8383B', moss: '#526B3E', glow: '#FF6A1A' },
        ash_amber: { basalt: '#4E4B48', ash: '#78736C', obsidian: '#2A2726', bronze: '#D4A24C', cloth: '#B85C2E', moss: '#687A42', glow: '#FF9E2C' },
        abyssal_teal: { basalt: '#2E3942', ash: '#526470', obsidian: '#18222B', bronze: '#B89B5E', cloth: '#2B6E7D', moss: '#3E7A65', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthBaseH = 0.24 * S;
    const plinthTierH = 0.18 * S;
    const plinthTopY = plinthBaseH + plinthTierH - 0.02 * S;
    const tierH = 0.92 * S;
    const collarH = 0.12 * S;
    const stackSpan = tierCount * tierH + (tierCount - 1) * (collarH * 0.55);
    const crownBaseY = plinthTopY + stackSpan - 0.03 * S;
    const crownH = 0.34 * S;
    const crownTopY = crownBaseY + crownH + 0.16 * S;

    const L = strictLayout({
        S, tierCount, hasWingCarvings,
        plinthBaseW: 2.32 * S, plinthBaseH, plinthBaseD: 2.18 * S,
        plinthTierW: 1.72 * S, plinthTierH, plinthTierD: 1.62 * S,
        plinthTopY,
        baseShaftW: 1.08 * S, baseShaftD: 0.96 * S,
        tierH, collarH, tierTaper: 0.91,
        crownBaseY, crownH, crownTopY
    });

    const matBasalt = makeMat('mat_totem_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.89, metalness: 0.03,
        weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
    });
    const matAsh = makeMat('mat_totem_ash', 'secondary_trim', {
        color: pal.ash, roughness: 0.85, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matObsidian = makeMat('mat_totem_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.24,
        hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.12
    });
    const matBronze = makeMat('mat_totem_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCloth = makeMat('mat_totem_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02,
        microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matMoss = makeMat('mat_totem_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matMagma = makeMat('mat_totem_magma', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

    const runeDecalMat = makeCanvasDecal('mat_totem_rune_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.obsidian, primaryColor: glowHex, accentColor: pal.bronze
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_totem_basalt) matByName.mat_totem_basalt.color.set(p.basalt);
        if (matByName.mat_totem_ash) matByName.mat_totem_ash.color.set(p.ash);
        if (matByName.mat_totem_obsidian) matByName.mat_totem_obsidian.color.set(p.obsidian);
        if (matByName.mat_totem_bronze) matByName.mat_totem_bronze.color.set(p.bronze);
        if (matByName.mat_totem_cloth) matByName.mat_totem_cloth.color.set(p.cloth);
        if (matByName.mat_totem_moss) matByName.mat_totem_moss.color.set(p.moss);
        if (matByName.mat_totem_magma) {
            matByName.mat_totem_magma.color.set(g);
            setDayEmissive(matByName.mat_totem_magma, g, 0.36);
            setNightEmissive(matByName.mat_totem_magma, g, 1.55);
        }
        if (matByName.mat_totem_rune_plaque) {
            setDayEmissive(matByName.mat_totem_rune_plaque, g, 0.18);
            setNightEmissive(matByName.mat_totem_rune_plaque, g, 0.95);
        }
    });

    const plinthNodes = [];
    const plinthBase = markNamedPart(makeMesh(
        'totem_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseD, 0.08 * S, 2, 2.35, 0.92)),
        matBasalt
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthNodes.push(plinthBase);

    const plinthTier = markNamedPart(makeMesh(
        'totem_plinth_tier',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTierW, L.plinthTierH, L.plinthTierD, 0.06 * S, 2, 2.4, 0.93)),
        matAsh
    ));
    plinthTier.position.set(0, L.plinthBaseH + L.plinthTierH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthTier);
    plinthNodes.push(plinthTier);

    const plinthTablet = markNamedPart(makeMesh(
        'totem_plinth_tablet',
        makeRecessedPanel(0.58 * S, 0.30 * S, 0.12 * S, 0.055 * S, 0.045 * S, 0.015 * S),
        matAsh
    ));
    plinthTablet.position.set(0, L.plinthBaseH + 0.04 * S, L.plinthTierD * 0.5 - 0.01 * S);
    animGroup.add(plinthTablet);
    mountSurfaceDecal('totem_front_rune_decal', plinthTablet, runeDecalMat, [0.42 * S, 0.17 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const hexCols = [
        [-0.84, 0.62, 0.44, 0.16], [0.86, 0.58, 0.38, 0.15],
        [-0.88, -0.58, 0.54, 0.17], [0.82, -0.66, 0.48, 0.16],
        [-0.44, -0.80, 0.36, 0.14], [0.46, -0.78, 0.42, 0.15]
    ];
    for (let i = 0; i < hexCols.length; i++) {
        const [cx, cz, ch, rCol] = hexCols[i];
        const colH = ch * S;
        const rTop = rCol * 0.88 * S;
        const rBot = rCol * S;
        const colGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [rBot, 0], [rBot, colH * 0.88], [rTop, colH], [0, colH]
        ], 6)));
        const colMesh = makeMesh(`totem_basalt_col_${i + 1}`, colGeo, i % 2 === 0 ? matBasalt : matAsh);
        colMesh.position.set(cx * S, 0.01 * S, cz * S);
        colMesh.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI, (rand() - 0.5) * 0.06);
        animGroup.add(colMesh);
        plinthNodes.push(colMesh);
    }

    const mossGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.15, seed: 11 });
    for (const [mi, mx, mz] of [[1, -0.62, 0.58], [2, 0.64, -0.54], [3, -0.56, -0.64]]) {
        const moss = makeMesh(`totem_lichen_tuft_${mi}`, mossGeo, matMoss);
        moss.position.set(mx * S, L.plinthBaseH + 0.03 * S, mz * S);
        moss.rotation.y = rand() * Math.PI * 2;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    const monolithNodes = [];
    const rivetGeo = makeRoundedBox(0.045 * S, 0.045 * S, 0.035 * S, 0.012 * S, 1, 2.4);
    const fangGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.022 * S, 0.06 * S], [0, 0.11 * S]
    ], 5)));
    const eyeCoreGeo = makeRoundedBox(0.13 * S, 0.075 * S, 0.045 * S, 0.022 * S, 2, 2.5);

    let cursorY = L.plinthTopY;
    let midTierY = L.plinthTopY + L.tierH;
    let midTierW = L.baseShaftW * 0.92;
    let backPlaqueHost = null;

    for (let t = 0; t < L.tierCount; t++) {
        const shrink = 1 - t * 0.095;
        const w = L.baseShaftW * shrink;
        const d = L.baseShaftD * shrink;
        const h = L.tierH * (1 - t * 0.04);
        const drumY = cursorY + h * 0.5;
        if (t === Math.min(1, L.tierCount - 1)) {
            midTierY = drumY;
            midTierW = w;
        }

        const drum = markNamedPart(makeMesh(
            `totem_tier_${t + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(w, h, d, 0.07 * S, 2, 2.35, L.tierTaper)),
            t % 2 === 0 ? matBasalt : matAsh
        ));
        drum.position.set(0, drumY, 0);
        animGroup.add(drum);
        monolithNodes.push(drum);
        if (t === 0) backPlaqueHost = drum;

        const evalFrontZ = (yVal) => {
            const u = Math.max(0, Math.min(1, (yVal - cursorY) / h));
            return d * 0.5 * (1 - (1 - L.tierTaper) * u);
        };

        const browY = cursorY + h * 0.72;
        const browW = w * 0.88;
        const browPts = [
            [-browW * 0.5, -0.05 * S], [0, -0.09 * S], [browW * 0.5, -0.05 * S],
            [browW * 0.46, 0.07 * S], [0, 0.03 * S], [-browW * 0.46, 0.07 * S]
        ];
        const brow = makeMesh(
            `totem_brow_${t + 1}`,
            bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, 0.14 * S, 0.02 * S, { cornerRadius: 0.02 * S })),
            matObsidian
        );
        brow.position.set(0, browY, evalFrontZ(browY) + 0.015 * S);
        animGroup.add(brow);

        const eyeY = cursorY + h * 0.56;
        const eyeFrontZ = evalFrontZ(eyeY);
        const eyeSockGeo = makeRecessedPanel(0.24 * S * shrink, 0.16 * S * shrink, 0.12 * S, 0.038 * S, 0.065 * S, 0.012 * S);
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const ex = sgn * (w * 0.23);
            const sock = makeMesh(`totem_eye_socket_${t + 1}_${side}`, eyeSockGeo, matAsh);
            sock.position.set(ex, eyeY, eyeFrontZ + 0.022 * S);
            sock.rotation.z = -sgn * 0.12;
            const eyeCore = makeMesh(`totem_eye_core_${t + 1}_${side}`, eyeCoreGeo, matMagma, false);
            eyeCore.position.set(ex, eyeY, eyeFrontZ + 0.042 * S);
            eyeCore.rotation.z = -sgn * 0.12;
            animGroup.add(sock, eyeCore);
        }
        eyeSockGeo.dispose();

        const noseY = cursorY + h * 0.44;
        const noseH = 0.28 * S * shrink;
        const nose = makeMesh(
            `totem_nose_${t + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S * shrink, noseH, 0.16 * S, 0.03 * S, 2, 2.4, 0.72)),
            matBasalt
        );
        nose.position.set(0, noseY, evalFrontZ(noseY) + 0.04 * S);
        animGroup.add(nose);

        const cheekY = cursorY + h * 0.36;
        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S * shrink, 0.22 * S * shrink, 0.12 * S, 0.025 * S, 2, 2.4));
        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(`totem_cheek_${t + 1}_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matObsidian);
            cheek.position.set(sgn * (w * 0.42), cheekY, evalFrontZ(cheekY) - 0.02 * S);
            cheek.rotation.y = sgn * 0.35;
            animGroup.add(cheek);
        }
        cheekGeo.dispose();

        const mouthY = cursorY + h * 0.21;
        const mouthZ = evalFrontZ(mouthY);
        const mouthW = w * 0.56;
        const mouthFrame = makeMesh(
            `totem_mouth_${t + 1}`,
            makeRecessedPanel(mouthW, 0.18 * S * shrink, 0.12 * S, 0.038 * S, 0.068 * S, 0.012 * S),
            matAsh
        );
        mouthFrame.position.set(0, mouthY, mouthZ + 0.022 * S);
        animGroup.add(mouthFrame);

        const mouthGlow = makeMesh(
            `totem_mouth_glow_${t + 1}`,
            makeRoundedBox(mouthW * 0.68, 0.065 * S * shrink, 0.03 * S, 0.01 * S, 1, 2.4),
            matMagma, false
        );
        mouthGlow.position.set(0, mouthY, mouthZ + 0.034 * S);
        animGroup.add(mouthGlow);

        for (const sgn of [-1, 1]) {
            const fang = makeMesh(`totem_fang_${t + 1}_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matAsh);
            fang.position.set(sgn * (mouthW * 0.26), mouthY + 0.065 * S * shrink, mouthZ + 0.056 * S);
            fang.rotation.x = Math.PI;
            animGroup.add(fang);
        }

        const backSpine = makeMesh(
            `totem_back_spine_${t + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S * shrink, h * 0.72, 0.14 * S, 0.03 * S, 2, 2.4, 0.85)),
            matObsidian
        );
        backSpine.position.set(0, drumY, -(evalFrontZ(drumY) + 0.02 * S));
        animGroup.add(backSpine);

        if (t < L.tierCount - 1) {
            const collarY = cursorY + h + L.collarH * 0.22;
            const collarW = w * L.tierTaper + 0.08 * S;
            const collarD = d * L.tierTaper + 0.08 * S;
            const collar = markNamedPart(makeMesh(
                `totem_bronze_collar_${t + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(collarW, L.collarH, collarD, 0.03 * S, 2, 2.5)),
                matBronze
            ));
            collar.position.set(0, collarY, 0);
            animGroup.add(collar);
            monolithNodes.push(collar);

            for (const sgn of [-1, 1]) {
                const rivF = makeMesh(`totem_rivet_${t + 1}_f_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matObsidian);
                rivF.position.set(sgn * collarW * 0.34, collarY, collarD * 0.5 + 0.008 * S);
                const rivB = makeMesh(`totem_rivet_${t + 1}_b_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matObsidian);
                rivB.position.set(sgn * collarW * 0.34, collarY, -(collarD * 0.5 + 0.008 * S));
                animGroup.add(rivF, rivB);
            }
            cursorY += h + L.collarH * 0.55;
        } else {
            cursorY += h;
        }
    }
    rivetGeo.dispose(); fangGeo.dispose(); eyeCoreGeo.dispose();

    if (backPlaqueHost) {
        const backPlaque = makeMesh(
            'totem_back_plaque',
            makeRecessedPanel(0.42 * S, 0.38 * S, 0.11 * S, 0.045 * S, 0.042 * S, 0.012 * S, { upAxis: '-z' }),
            matAsh
        );
        backPlaque.position.set(0, L.plinthTopY + L.tierH * 0.48, -(L.baseShaftD * 0.5 * 0.96 + 0.025 * S));
        animGroup.add(backPlaque);
        mountSurfaceDecal('totem_back_rune_decal', backPlaque, runeDecalMat, [0.30 * S, 0.26 * S], {
            face: '-z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    const crownW = L.baseShaftW * (1 - (L.tierCount - 1) * 0.095) * 1.12;
    const crownD = L.baseShaftD * (1 - (L.tierCount - 1) * 0.095) * 1.08;
    const crownCap = markNamedPart(makeMesh(
        'totem_crown_capstone',
        bakeConvexEdgeHighlight(makeRoundedBox(crownW, L.crownH, crownD, 0.06 * S, 2, 2.35, 1.12)),
        matBasalt
    ));
    crownCap.position.set(0, L.crownBaseY + L.crownH * 0.5, 0);
    animGroup.add(crownCap);
    monolithNodes.push(crownCap);

    const crownTrim = makeMesh(
        'totem_crown_bronze_rim',
        bakeConvexEdgeHighlight(makeRoundedBox(crownW * 1.06, 0.08 * S, crownD * 1.06, 0.025 * S, 2, 2.5)),
        matBronze
    );
    crownTrim.position.set(0, L.crownBaseY + L.crownH - 0.02 * S, 0);
    animGroup.add(crownTrim);

    const rBowl = 0.28 * S;
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rBowl * 0.72, 0], [rBowl, 0.08 * S], [rBowl * 1.08, 0.16 * S],
        [rBowl * 0.88, 0.16 * S], [rBowl * 0.72, 0.06 * S], [0, 0.06 * S]
    ], 12));
    const summitBrazier = markNamedPart(makeMesh('totem_summit_brazier', bowlGeo, matObsidian));
    summitBrazier.position.set(0, L.crownBaseY + L.crownH + 0.01 * S, 0);
    animGroup.add(summitBrazier);
    monolithNodes.push(summitBrazier);

    const emberGeo = makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.15, scaleY: 0.75, scaleZ: 1.15, seed: 7 }));
    const summitEmbers = markNamedPart(makeMesh('totem_summit_embers', emberGeo, matMagma, false));
    summitEmbers.position.set(0, L.crownBaseY + L.crownH + 0.12 * S, 0);
    animGroup.add(summitEmbers);

    const hornPts = [[0, 0], [0.16 * S, 0.04 * S], [0.30 * S, 0.24 * S], [0.36 * S, 0.44 * S], [0.22 * S, 0.36 * S], [0.08 * S, 0.16 * S], [0, 0.12 * S]];
    const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPts, 0.12 * S, 0.02 * S, { cornerRadius: 0.02 * S }));
    for (const sgn of [-1, 1]) {
        const horn = makeMesh(`totem_crown_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matObsidian);
        horn.position.set(sgn * (crownW * 0.42), L.crownBaseY + L.crownH * 0.55, 0);
        if (sgn < 0) horn.rotation.y = Math.PI;
        animGroup.add(horn);
    }
    hornGeo.dispose();

    if (L.hasWingCarvings) {
        const wingPts = [
            [0, -0.34 * S], [0.56 * S, -0.22 * S], [0.74 * S, 0.02 * S],
            [0.54 * S, 0.12 * S], [0.82 * S, 0.30 * S], [0.46 * S, 0.42 * S],
            [0.24 * S, 0.38 * S], [0, 0.28 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.14 * S, 0.022 * S, { cornerRadius: 0.02 * S }));
        const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.48 * S, 0.22 * S, 0.03 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const wingMount = makeMesh(`totem_wing_mount_${side}`, mountGeo, matBronze);
            wingMount.position.set(sgn * (midTierW * 0.49), midTierY, -0.02 * S);
            const wing = markNamedPart(makeMesh(`totem_obsidian_wing_${side}`, wingGeo, matObsidian));
            wing.position.set(sgn * (midTierW * 0.48), midTierY + 0.04 * S, -0.02 * S);
            if (sgn < 0) wing.rotation.y = Math.PI;
            animGroup.add(wingMount, wing);
        }
        wingGeo.dispose(); mountGeo.dispose();

        const brazX = 0.72 * S;
        const brazZ = 0.52 * S;
        const sidePedestal = markNamedPart(makeMesh(
            'totem_side_brazier_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.48 * S, 0.38 * S, 0.04 * S, 2, 2.4, 0.86)),
            matBasalt
        ));
        sidePedestal.position.set(brazX, L.plinthBaseH + 0.22 * S, brazZ);
        const sideBowl = makeMesh('totem_side_brazier_bowl', bowlGeo, matBronze);
        sideBowl.scale.set(0.76, 0.76, 0.76);
        sideBowl.position.set(brazX, L.plinthBaseH + 0.45 * S, brazZ);
        const sideEmbers = makeMesh('totem_side_brazier_embers', emberGeo, matMagma, false);
        sideEmbers.scale.set(0.68, 0.68, 0.68);
        sideEmbers.position.set(brazX, L.plinthBaseH + 0.54 * S, brazZ);
        animGroup.add(sidePedestal, sideBowl, sideEmbers);

        const shardCoords = [[-0.68, 0.42, 0.58, 0.14], [-0.82, 0.26, 0.42, 0.11], [-0.58, 0.22, 0.36, 0.10]];
        for (let si = 0; si < shardCoords.length; si++) {
            const [sx, sz, sh, rShard] = shardCoords[si];
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [rShard * S, 0], [rShard * 0.72 * S, sh * 0.68 * S], [0, sh * S]
            ], 5)));
            const shard = makeMesh(`totem_obsidian_shard_${si + 1}`, shardGeo, matObsidian);
            shard.position.set(sx * S, L.plinthBaseH - 0.02 * S, sz * S);
            shard.rotation.set(0.14 * (si - 1), si * 1.1, 0.18 + si * 0.06);
            animGroup.add(shard);
        }

        const sashRingY = L.plinthTopY + L.tierH + L.collarH * 0.18;
        const sashX = -(L.baseShaftW * 0.5 + 0.04 * S);
        makeStrutBetween(
            'totem_sash_pin',
            [sashX + 0.12 * S, sashRingY, 0.08 * S],
            [sashX - 0.04 * S, sashRingY, 0.08 * S],
            0.032 * S, matBronze, { parent: animGroup, embed: 0.02 * S }
        );
        const sashGeo = makeSubdividedSheet(0.28 * S, 0.76 * S, 0.018 * S, {
            segX: 6, segY: 10, topWidthRatio: 0.85, bottomWidthRatio: 1.12,
            curveZ: 0.06 * S, slopeZ: 0.04 * S, pleatAmp: 0.016 * S, pleatCount: 2, centered: false
        });
        const sash = markNamedPart(makeMesh('totem_ritual_sash', sashGeo, matCloth));
        sash.position.set(sashX - 0.02 * S, sashRingY, 0.08 * S);
        sash.rotation.y = -Math.PI * 0.5;
        sash.receiveShadow = false;
        animGroup.add(sash);
    }

    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthTierD * 0.5 + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthNodes, { name: 'col_totem_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(monolithNodes, { name: 'col_totem_monolith', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}