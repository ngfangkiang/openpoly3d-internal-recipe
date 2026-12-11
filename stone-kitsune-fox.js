// Asset: stone_kitsune_fox | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Seated Inari stone kitsune guardian statue on tiered carved granite plinth with optional vermilion bib, shimenawa rope, hoju spirit orb, and corner stone lantern.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'stone_kitsune_fox',
    name: 'Stone Kitsune Fox',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['shrine_guardian', 'night_lantern_glow', 'equippable_sockets'],
    sceneTags: ['kitsune', 'fox', 'statue', 'shrine', 'inari', 'feudal_japan', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_vermilion', options: ['granite_vermilion', 'mossy_basalt', 'sacred_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plinthHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.24, max: 0.52, step: 0.04 },
        hasShrineAccoutrements: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Inari Granite Guardian', values: { colorway: 'granite_vermilion', accentColor: '', plinthHeight: 0.36, hasShrineAccoutrements: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Forest Fox', values: { colorway: 'mossy_basalt', accentColor: '', plinthHeight: 0.24, hasShrineAccoutrements: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Marble Kitsune', values: { colorway: 'sacred_marble', accentColor: '', plinthHeight: 0.52, hasShrineAccoutrements: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Spirit Lantern Vigil', values: { colorway: 'granite_vermilion', accentColor: '#FF9E2C', plinthHeight: 0.40, hasShrineAccoutrements: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Bare Monolith Fox', values: { colorway: 'mossy_basalt', accentColor: '#00E5FF', plinthHeight: 0.44, hasShrineAccoutrements: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['inari_torii_gate', 'stone_toro_lantern', 'shrine_offering_box', 'feudal_shrine_pavilion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        makeCreatureHeadLoft, evalCreatureHeadPoint, makeSculptedPawOrHoof,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_vermilion', 'mossy_basalt', 'sacred_marble'], 'granite_vermilion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plinthHeight = clamp(options.plinthHeight, 0.24, 0.52, 0.36);
    const hasShrineAccoutrements = options.hasShrineAccoutrements !== undefined ? Boolean(options.hasShrineAccoutrements) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, plinthHeight, hasShrineAccoutrements, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_vermilion: { stone: '#8E949B', stoneDark: '#646B73', moss: '#4E8C44', bib: '#C93B4B', rope: '#C8A568', brass: '#D4A24C', glow: '#FF9E2C' },
        mossy_basalt: { stone: '#68717A', stoneDark: '#485058', moss: '#3F7D3B', bib: '#9E323C', rope: '#AE8E58', brass: '#B88D44', glow: '#00E5FF' },
        sacred_marble: { stone: '#DCD8CE', stoneDark: '#AEA89C', moss: '#5E9850', bib: '#C93B4B', rope: '#D8BA7C', brass: '#E0B256', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_vermilion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pH = plinthHeight * S;
    const footH = pH * 0.32;
    const shaftH = pH * 0.46;
    const capH = pH * 0.24;
    const seatY = footH + shaftH + capH - 0.02 * S;

    const L = strictLayout({
        S,
        plinthH: pH,
        footW: 0.98 * S, footD: 1.08 * S, footH,
        shaftW: 0.80 * S, shaftD: 0.90 * S, shaftH,
        capW: 0.92 * S, capD: 1.02 * S, capH,
        seatY,
        bodyH: 0.64 * S,
        headLen: 0.34 * S, craniumW: 0.25 * S, craniumH: 0.23 * S,
        snoutW: 0.115 * S, snoutH: 0.095 * S,
        headY: seatY + 0.66 * S,
        headZ: 0.09 * S,
        hasShrineAccoutrements: hasShrineAccoutrements ? 1 : 0
    });

    const matStone = makeMat('mat_kitsune_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_kitsune_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_kitsune_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matBib = makeMat('mat_shrine_bib', 'cloth_accent', {
        color: pal.bib, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRope = makeMat('mat_shrine_rope', 'wood_natural', {
        color: pal.rope, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matPaper = makeMat('mat_shide_paper', 'cloth_accent', {
        color: '#F5EFE2', roughness: 0.66, metalness: 0.01
    });
    const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_spirit_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_vermilion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kitsune_stone) matByName.mat_kitsune_stone.color.set(p.stone);
        if (matByName.mat_kitsune_stone_dark) matByName.mat_kitsune_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_kitsune_moss) matByName.mat_kitsune_moss.color.set(p.moss);
        if (matByName.mat_shrine_bib) matByName.mat_shrine_bib.color.set(p.bib);
        if (matByName.mat_shrine_rope) matByName.mat_shrine_rope.color.set(p.rope);
        if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
        if (matByName.mat_spirit_glow) {
            matByName.mat_spirit_glow.color.set(g);
            setDayEmissive(matByName.mat_spirit_glow, g, 0.18);
            setNightEmissive(matByName.mat_spirit_glow, g, 1.65);
        }
    });

    // ---- 1. Tiered Carved Granite Plinth ----
    const plinthGroup = makeGroup('plinth_assembly');
    animGroup.add(plinthGroup);

    const plinthFoot = markNamedPart(makeMesh(
        'plinth_foot',
        bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.032 * S, 2, 2.35, 0.94)),
        matStoneDark
    ));
    plinthFoot.position.set(0, L.footH * 0.5, 0);
    plinthGroup.add(plinthFoot);

    const shaftBaseY = L.footH - 0.01 * S;
    const plinthShaft = markNamedPart(makeMesh(
        'plinth_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.026 * S, 2, 2.45, 0.97)),
        matStone
    ));
    plinthShaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    plinthGroup.add(plinthShaft);

    const capBaseY = shaftBaseY + L.shaftH - 0.01 * S;
    const plinthCap = markNamedPart(makeMesh(
        'plinth_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.028 * S, 2, 2.38, 1.04)),
        matStone
    ));
    plinthCap.position.set(0, capBaseY + L.capH * 0.5, 0);
    plinthGroup.add(plinthCap);

    // Front and rear recessed shrine panels on plinth shaft (strictly proud of tapered face)
    const panelH = Math.min(L.shaftH * 0.72, 0.18 * S);
    const panelW = L.shaftW * 0.58;
    const frontTablet = markNamedPart(makeMesh(
        'plinth_front_tablet',
        makeRecessedPanel(panelW, panelH, 0.036 * S, 0.022 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }),
        matStoneDark
    ));
    frontTablet.position.set(0, shaftBaseY + L.shaftH * 0.5, L.shaftD * 0.5 + 0.006 * S);
    plinthGroup.add(frontTablet);

    const backTablet = makeMesh(
        'plinth_back_tablet',
        makeRecessedPanel(panelW * 0.86, panelH * 0.88, 0.032 * S, 0.020 * S, 0.014 * S, 0.008 * S, { upAxis: '-z' }),
        matStoneDark
    );
    backTablet.position.set(0, shaftBaseY + L.shaftH * 0.5, -(L.shaftD * 0.5 + 0.006 * S));
    plinthGroup.add(backTablet);

    // Side carved stone bosses for 4-view richness
    const sideBossGeo = makeRoundedBox(0.030 * S, panelH * 0.72, L.shaftD * 0.42, 0.010 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const sb = makeMesh(`plinth_side_boss_${sx > 0 ? 'l' : 'r'}`, sideBossGeo, matStoneDark);
        sb.position.set(sx * (L.shaftW * 0.5 + 0.004 * S), shaftBaseY + L.shaftH * 0.5, 0);
        plinthGroup.add(sb);
    }
    sideBossGeo.dispose();

    // 512px East Asian Shrine Crest Decal inside front recessed tablet
    const crestDecalMat = makeCanvasDecal('mat_shrine_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.stoneDark, primaryColor: '#E6C27A', accentColor: pal.bib
        });
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.16 });
    mountSurfaceDecal('plinth_shrine_crest', frontTablet, crestDecalMat, [panelW * 0.76, panelH * 0.76], {
        face: '+z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.004 * S, parent: plinthGroup
    });

    // Grounded organic moss patches clamped strictly within plinth footprint
    const mossSpots = [
        [0.34 * S, L.footH + 0.006 * S, 0.36 * S, 0.095 * S, 1.35, 0.38, 1.05],
        [-0.36 * S, L.footH + 0.006 * S, -0.34 * S, 0.085 * S, 1.2, 0.36, 1.15],
        [0.32 * S, L.seatY + 0.004 * S, -0.34 * S, 0.075 * S, 1.15, 0.34, 1.1]
    ];
    for (const [mi, [mx, my, mz, rMoss, sx, sy, sz]] of mossSpots.entries()) {
        const mGeo = makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + mi * 7 });
        const moss = makeMesh(`plinth_moss_${mi + 1}`, mGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.y = (rand() - 0.5) * 0.8;
        plinthGroup.add(moss);
    }

    // ---- 2. Seated Stone Kitsune Fox Sculpture ----
    const foxGroup = makeGroup('kitsune_statue');
    animGroup.add(foxGroup);

    // Upright seated spine loft (pelvis -> arched back -> proud chest -> neck base)
    const bodyPath = [
        [0, L.seatY - 0.015 * S, -0.10 * S],
        [0, L.seatY + 0.14 * S, -0.05 * S],
        [0, L.seatY + 0.32 * S, 0.02 * S],
        [0, L.seatY + 0.48 * S, 0.07 * S],
        [0, L.seatY + 0.62 * S, 0.06 * S]
    ];
    const bodyStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.17 * S, scaleY: 0.19 * S },
        { t: 0.25, profile: 'circle', scaleX: 0.185 * S, scaleY: 0.18 * S },
        { t: 0.55, profile: 'circle', scaleX: 0.145 * S, scaleY: 0.15 * S },
        { t: 0.80, profile: 'circle', scaleX: 0.155 * S, scaleY: 0.155 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.095 * S, scaleY: 0.10 * S }
    ];
    const foxBody = markNamedPart(makeMesh(
        'kitsune_torso',
        bakeConvexEdgeHighlight(makeLoftSurface(bodyPath, bodyStations, {
            tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        })),
        matStone
    ));
    foxGroup.add(foxBody);

    // Carved chest ruff / fur mane
    const ruffPts = [
        [0, -0.08 * S], [0.06 * S, -0.07 * S], [0.13 * S, -0.02 * S],
        [0.145 * S, 0.04 * S], [0.11 * S, 0.09 * S], [0, 0.10 * S]
    ];
    const chestRuff = markNamedPart(makeMesh(
        'kitsune_chest_ruff',
        makeLatheProfile(ruffPts, 14, [1.05, 1.0, 0.82]),
        matStone
    ));
    chestRuff.position.set(0, L.seatY + 0.46 * S, 0.135 * S);
    chestRuff.rotation.x = 0.28;
    foxGroup.add(chestRuff);

    // Seated hind haunches + tucked hind paws planted on plinth cap
    const haunchGeo = makeSmoothBlob(0.145 * S, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 0.78, scaleY: 1.18, scaleZ: 1.32, seed: 11 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const haunch = markNamedPart(makeMesh(`kitsune_haunch_${tag}`, haunchGeo, matStone));
        haunch.position.set(sgn * 0.15 * S, L.seatY + 0.145 * S, -0.07 * S);
        haunch.rotation.set(0.18, sgn * 0.14, -sgn * 0.12);
        foxGroup.add(haunch);

        const hindPaw = makeSculptedPawOrHoof(`kitsune_hind_paw_${tag}`, 'canine_paw', {
            primary: matStone, claw: matStoneDark, pad: matStoneDark
        }, { scale: 0.62 * S });
        hindPaw.position.set(sgn * 0.175 * S, L.seatY + 0.025 * S, 0.06 * S);
        hindPaw.rotation.y = sgn * 0.24;
        foxGroup.add(hindPaw);
    }
    haunchGeo.dispose();

    // Regal upright front legs + shoulder puffs + planted front paws
    const shPuffGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 0.88, scaleY: 1.12, scaleZ: 1.05, seed: 23 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const legPts = [
            [sgn * 0.115 * S, L.seatY + 0.45 * S, 0.105 * S],
            [sgn * 0.112 * S, L.seatY + 0.28 * S, 0.155 * S],
            [sgn * 0.102 * S, L.seatY + 0.12 * S, 0.175 * S],
            [sgn * 0.100 * S, L.seatY + 0.025 * S, 0.185 * S]
        ];
        const foreleg = markNamedPart(makeMesh(
            `kitsune_foreleg_${tag}`,
            makeTaperedTube(legPts, [0.064 * S, 0.052 * S, 0.044 * S, 0.046 * S], 12, 10, { capEnds: true }),
            matStone
        ));
        foxGroup.add(foreleg);

        const shPuff = makeMesh(`kitsune_shoulder_${tag}`, shPuffGeo, matStone);
        shPuff.position.set(sgn * 0.125 * S, L.seatY + 0.44 * S, 0.095 * S);
        foxGroup.add(shPuff);

        const frontPaw = makeSculptedPawOrHoof(`kitsune_front_paw_${tag}`, 'canine_paw', {
            primary: matStone, claw: matStoneDark, pad: matStoneDark
        }, { scale: 0.56 * S });
        frontPaw.position.set(sgn * 0.100 * S, L.seatY + 0.024 * S, 0.215 * S);
        frontPaw.rotation.y = sgn * 0.06;
        foxGroup.add(frontPaw);
    }
    shPuffGeo.dispose();

    // Sculpted Kitsune Fox Head
    const headGroup = makeGroup('kitsune_head_group');
    headGroup.position.set(0, L.headY, L.headZ);
    headGroup.rotation.set(0.06, 0, 0);
    foxGroup.add(headGroup);

    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.026 * S,
        browRidge: 0.14,
        orbitIndent: 0.08,
        cheekboneFlare: 0.28,
        tubularSeg: 16,
        radialSeg: 14
    };
    const headMesh = markNamedPart(makeMesh('kitsune_head', bakeConvexEdgeHighlight(makeCreatureHeadLoft(headSpec)), matStone));
    headGroup.add(headMesh);

    // Sculpted nose tip
    const nosePos = evalCreatureHeadPoint(headSpec, 0.98, 0, 0.004 * S);
    const noseMesh = makeMesh('kitsune_nose', makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.9 }), matStoneDark);
    noseMesh.position.set(nosePos[0], nosePos[1], nosePos[2]);
    headGroup.add(noseMesh);

    // Carved slanted fox eyes (glow softly at night) + brow arches + fluffy cheek ruffs
    const eyeGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.35, scaleY: 0.58, scaleZ: 0.72 });
    const browGeo = makeRoundedBox(0.058 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyePt = evalCreatureHeadPoint(headSpec, 0.54, sgn * 36, 0.003 * S);
        const eye = markNamedPart(makeMesh(`kitsune_eye_${tag}`, eyeGeo, matGlow));
        eye.position.set(eyePt[0], eyePt[1], eyePt[2]);
        eye.rotation.set(0.08, sgn * 0.55, sgn * 0.28);
        headGroup.add(eye);

        const browPt = evalCreatureHeadPoint(headSpec, 0.52, sgn * 30, 0.012 * S);
        const brow = makeMesh(`kitsune_brow_${tag}`, browGeo, matStoneDark);
        brow.position.set(browPt[0], browPt[1] + 0.016 * S, browPt[2]);
        brow.rotation.set(0.12, sgn * 0.45, sgn * 0.32);
        headGroup.add(brow);

        // Swept cheek fur tuft
        const cheekBase = evalCreatureHeadPoint(headSpec, 0.34, sgn * 84, -0.006 * S);
        const cheekPts = [
            [cheekBase[0], cheekBase[1], cheekBase[2]],
            [cheekBase[0] + sgn * 0.052 * S, cheekBase[1] - 0.010 * S, cheekBase[2] - 0.028 * S],
            [cheekBase[0] + sgn * 0.082 * S, cheekBase[1] + 0.010 * S, cheekBase[2] - 0.068 * S]
        ];
        const cheekRuff = makeMesh(
            `kitsune_cheek_ruff_${tag}`,
            makeTaperedTube(cheekPts, [0.036 * S, 0.026 * S, 0.008 * S], 8, 8, { profile: 'ribbon', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true }),
            matStone
        );
        headGroup.add(cheekRuff);
    }
    eyeGeo.dispose(); browGeo.dispose();

    // Forehead sacred seal gem
    const sealPt = evalCreatureHeadPoint(headSpec, 0.44, 0, 0.006 * S);
    const foreheadSeal = markNamedPart(makeMesh(
        'kitsune_forehead_seal',
        makeLatheProfile([[0, -0.020 * S], [0.016 * S, -0.004 * S], [0.011 * S, 0.012 * S], [0, 0.024 * S]], 8, [0.85, 1.0, 0.45]),
        matGlow
    ));
    foreheadSeal.position.set(sealPt[0], sealPt[1] + 0.014 * S, sealPt[2]);
    foreheadSeal.rotation.x = -0.35;
    headGroup.add(foreheadSeal);

    // Tall iconic pointed kitsune ears (outer stone shell + carved dark inner ear)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.24, sgn * 48, -0.015 * S);
        const earPath = [
            [earAnchor[0], earAnchor[1], earAnchor[2]],
            [earAnchor[0] + sgn * 0.036 * S, earAnchor[1] + 0.105 * S, earAnchor[2] + 0.010 * S],
            [earAnchor[0] + sgn * 0.062 * S, earAnchor[1] + 0.205 * S, earAnchor[2] + 0.004 * S],
            [earAnchor[0] + sgn * 0.072 * S, earAnchor[1] + 0.245 * S, earAnchor[2] - 0.006 * S]
        ];
        const earOuter = markNamedPart(makeMesh(
            `kitsune_ear_${tag}`,
            bakeConvexEdgeHighlight(makeLoftSurface(earPath, [
                { t: 0.0, profile: 'd_trim', scaleX: 0.056 * S, scaleY: 0.044 * S },
                { t: 0.42, profile: 'd_trim', scaleX: 0.048 * S, scaleY: 0.032 * S },
                { t: 0.82, profile: 'd_trim', scaleX: 0.022 * S, scaleY: 0.015 * S },
                { t: 1.0, profile: 'circle', scaleX: 0.006 * S, scaleY: 0.006 * S }
            ], { tubularSeg: 12, radialSeg: 10, normalHint: [0, 0, -1], binormalHint: [1, 0, 0], smoothCapNormals: true })),
            matStone
        ));
        headGroup.add(earOuter);

        const innerPath = [
            [earAnchor[0] + sgn * 0.010 * S, earAnchor[1] + 0.028 * S, earAnchor[2] + 0.018 * S],
            [earAnchor[0] + sgn * 0.038 * S, earAnchor[1] + 0.115 * S, earAnchor[2] + 0.024 * S],
            [earAnchor[0] + sgn * 0.058 * S, earAnchor[1] + 0.195 * S, earAnchor[2] + 0.012 * S]
        ];
        const earInner = makeMesh(
            `kitsune_ear_inner_${tag}`,
            makeTaperedTube(innerPath, [0.026 * S, 0.020 * S, 0.005 * S], 8, 8, { profile: 'ribbon', aspect: 0.52, normalHint: [0, 0, 1], capEnds: true }),
            matStoneDark
        );
        headGroup.add(earInner);
    }

    // ---- 3. Monumental Flame-Shaped Sweeping Kitsune Tail (Back-3/4 Hero Focal) ----
    const tailPts = [
        [0, L.seatY + 0.06 * S, -0.15 * S],
        [0, L.seatY + 0.10 * S, -0.27 * S],
        [0, L.seatY + 0.26 * S, -0.34 * S],
        [0, L.seatY + 0.48 * S, -0.32 * S],
        [0, L.seatY + 0.70 * S, -0.25 * S],
        [0, L.seatY + 0.87 * S, -0.21 * S],
        [0, L.seatY + 0.97 * S, -0.25 * S]
    ];
    const tailRadii = [0.088 * S, 0.135 * S, 0.165 * S, 0.155 * S, 0.115 * S, 0.056 * S, 0.014 * S];
    const mainTail = markNamedPart(makeMesh(
        'kitsune_tail_main',
        bakeConvexEdgeHighlight(makeTaperedTube(tailPts, tailRadii, 22, 14, { capEnds: true })),
        matStone
    ));
    foxGroup.add(mainTail);

    // Carved tail-base stone scroll support (grounds tail smoothly to plinth cap)
    const tailSupport = makeMesh(
        'kitsune_tail_support',
        makeRoundedBox(0.24 * S, 0.10 * S, 0.20 * S, 0.03 * S, 2, 2.4, 0.88),
        matStoneDark
    );
    tailSupport.position.set(0, L.seatY + 0.042 * S, -0.24 * S);
    foxGroup.add(tailSupport);

    // Flanking carved flame-fur tail curls (elevates back_34 & top_down silhouette)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curlPts = [
            [sgn * 0.07 * S, L.seatY + 0.18 * S, -0.25 * S],
            [sgn * 0.16 * S, L.seatY + 0.34 * S, -0.31 * S],
            [sgn * 0.19 * S, L.seatY + 0.54 * S, -0.28 * S],
            [sgn * 0.13 * S, L.seatY + 0.69 * S, -0.24 * S]
        ];
        const tailCurl = makeMesh(
            `kitsune_tail_curl_${tag}`,
            makeTaperedTube(curlPts, [0.068 * S, 0.064 * S, 0.044 * S, 0.012 * S], 14, 10, { capEnds: true }),
            matStone
        );
        foxGroup.add(tailCurl);
    }

    // ---- 4. Shrine Accoutrements (Structure Knob: Bib, Shimenawa, Hoju Orb, Corner Stone Lantern) ----
    if (hasShrineAccoutrements) {
        // Vermilion shrine bib (yodarekake) draped over chest ruff
        const bibMesh = markNamedPart(makeMesh(
            'shrine_bib_cloth',
            makeSubdividedSheet(0.27 * S, 0.24 * S, 0.014 * S, {
                segX: 10, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 0.42,
                curveZ: 0.032 * S, slopeZ: 0.045 * S, wrapCurvX: 1.85,
                pleatAmp: 0.007 * S, pleatCount: 3, centered: false
            }),
            matBib
        ));
        bibMesh.position.set(0, L.seatY + 0.55 * S, 0.145 * S);
        bibMesh.rotation.x = -0.18;
        foxGroup.add(bibMesh);

        // Braided bib collar cord + rear knot & trailing ribbon ends on back of neck
        const collarPts = [];
        for (let k = 0; k <= 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.122 * S,
                L.seatY + 0.575 * S - Math.cos(a) * 0.022 * S,
                0.055 * S + Math.cos(a) * 0.122 * S
            ]);
        }
        const bibCord = makeMesh('shrine_bib_cord', makeTaperedTube(collarPts, 0.018 * S, 20, 8, { closed: true }), matRope);
        foxGroup.add(bibCord);

        // Brass collar bell (suzu) on front chest
        const bellMesh = markNamedPart(makeMesh(
            'shrine_collar_bell',
            makeLatheProfile([[0, -0.026 * S], [0.024 * S, -0.016 * S], [0.028 * S, 0], [0.022 * S, 0.020 * S], [0, 0.026 * S]], 12),
            matBrass
        ));
        bellMesh.position.set(0, L.seatY + 0.535 * S, 0.195 * S);
        foxGroup.add(bellMesh);

        // Rear bib knot & two trailing tassels (back_34 detail)
        const knot = makeMesh('shrine_bib_knot', makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.08 }), matBib);
        knot.position.set(0, L.seatY + 0.59 * S, -0.068 * S);
        foxGroup.add(knot);
        for (const sgn of [-1, 1]) {
            const ribPts = [
                [sgn * 0.014 * S, L.seatY + 0.58 * S, -0.072 * S],
                [sgn * 0.044 * S, L.seatY + 0.49 * S, -0.095 * S],
                [sgn * 0.056 * S, L.seatY + 0.41 * S, -0.082 * S]
            ];
            const rib = makeMesh(
                `shrine_bib_ribbon_${sgn > 0 ? 'l' : 'r'}`,
                makeTaperedTube(ribPts, [0.014 * S, 0.018 * S, 0.020 * S], 8, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, -1], capEnds: true }),
                matBib
            );
            foxGroup.add(rib);
        }

        // Sacred Hoju Spirit Jewel held in the kitsune's mouth
        const hojuAnchor = evalCreatureHeadPoint(headSpec, 0.90, 0, -0.010 * S);
        const hojuGroup = makeGroup('kitsune_hoju_orb_group');
        hojuGroup.position.set(hojuAnchor[0], hojuAnchor[1] - 0.038 * S, hojuAnchor[2] + 0.024 * S);
        headGroup.add(hojuGroup);

        const hojuOrb = markNamedPart(makeMesh(
            'kitsune_hoju_orb',
            makeLatheProfile([
                [0, -0.044 * S], [0.032 * S, -0.036 * S], [0.048 * S, -0.008 * S],
                [0.044 * S, 0.022 * S], [0.024 * S, 0.048 * S], [0.009 * S, 0.068 * S], [0, 0.078 * S]
            ], 14),
            matGlow
        ));
        hojuGroup.add(hojuOrb);

        const hojuRing = makeMesh(
            'kitsune_hoju_band',
            makeLatheProfile([[0, -0.009 * S], [0.052 * S, -0.009 * S], [0.054 * S, 0], [0.052 * S, 0.009 * S], [0, 0.009 * S]], 14),
            matBrass
        );
        hojuRing.position.set(0, -0.006 * S, 0);
        hojuGroup.add(hojuRing);

        // Shimenawa sacred rope wrapped cleanly around upper plinth shaft + 3 folded shide paper zigzags
        const ropeY = shaftBaseY + L.shaftH * 0.78;
        const rHalfX = L.shaftW * 0.5 + 0.020 * S;
        const rHalfZ = L.shaftD * 0.5 + 0.020 * S;
        const shimenawaPts = [
            [-rHalfX, ropeY, rHalfZ], [0, ropeY - 0.012 * S, rHalfZ + 0.014 * S], [rHalfX, ropeY, rHalfZ],
            [rHalfX + 0.008 * S, ropeY, 0], [rHalfX, ropeY, -rHalfZ],
            [0, ropeY, -rHalfZ - 0.008 * S], [-rHalfX, ropeY, -rHalfZ], [-rHalfX - 0.008 * S, ropeY, 0]
        ];
        const shimenawa = markNamedPart(makeMesh(
            'plinth_shimenawa_rope',
            makeTaperedTube(shimenawaPts, [0.020 * S, 0.032 * S, 0.020 * S, 0.018 * S, 0.018 * S, 0.016 * S, 0.018 * S, 0.018 * S], 32, 8, { closed: true }),
            matRope
        ));
        plinthGroup.add(shimenawa);

        const shidePts = [
            [-0.014 * S, 0], [0.014 * S, 0], [0.020 * S, -0.038 * S],
            [0.006 * S, -0.042 * S], [0.022 * S, -0.082 * S], [-0.008 * S, -0.086 * S],
            [-0.018 * S, -0.048 * S], [-0.004 * S, -0.044 * S]
        ];
        const shideGeo = makeBeveledExtrude(shidePts, 0.006 * S, 0.0015 * S, { axis: 'z' });
        for (const [si, sx] of [-0.22 * S, 0, 0.22 * S].entries()) {
            const shide = makeMesh(`shimenawa_shide_${si + 1}`, shideGeo, matPaper);
            shide.position.set(sx, ropeY - 0.008 * S, rHalfZ + 0.024 * S);
            shide.rotation.z = (si - 1) * 0.08;
            plinthGroup.add(shide);
        }
        shideGeo.dispose();

        // Hero Asymmetry 1: Mini Stone Toro Lantern on front-right plinth corner (strictly inside cap footprint)
        const lantX = -(L.capW * 0.5 - 0.14 * S);
        const lantZ = L.capD * 0.5 - 0.15 * S;
        const lanternGroup = makeGroup('corner_toro_lantern');
        lanternGroup.position.set(lantX, L.seatY - 0.008 * S, lantZ);
        lanternGroup.rotation.y = 0.22;
        plinthGroup.add(lanternGroup);

        const lBase = makeMesh('toro_base', makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.078 * S, 0.038 * S], [0.046 * S, 0.054 * S],
            [0.038 * S, 0.145 * S], [0.072 * S, 0.168 * S], [0, 0.172 * S]
        ], 6), matStoneDark);
        lanternGroup.add(lBase);

        const lFirebox = markNamedPart(makeMesh(
            'toro_firebox_glow',
            makeRoundedBox(0.076 * S, 0.086 * S, 0.076 * S, 0.012 * S, 1, 2.5),
            matGlow
        ));
        lFirebox.position.set(0, 0.212 * S, 0);
        lanternGroup.add(lFirebox);

        // 4 corner stone mullions framing lantern firebox
        for (const [mx, mz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
            makeStrutBetween(
                `toro_mullion_${mx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`,
                [mx * 0.042 * S, 0.166 * S, mz * 0.042 * S],
                [mx * 0.042 * S, 0.264 * S, mz * 0.042 * S],
                0.010 * S, matStone, { parent: lanternGroup, embed: 0.008 * S }
            );
        }

        const lRoof = markNamedPart(makeMesh('toro_roof_cap', makeLatheProfile([
            [0, 0.256 * S], [0.118 * S, 0.258 * S], [0.104 * S, 0.282 * S],
            [0.048 * S, 0.324 * S], [0.018 * S, 0.340 * S], [0.024 * S, 0.354 * S], [0, 0.372 * S]
        ], 6), matStone));
        lanternGroup.add(lRoof);

        // Hero Asymmetry 2: Brass offering dish with twin sacred mochi on front-left plinth corner
        const dishX = L.capW * 0.5 - 0.14 * S;
        const dishZ = L.capD * 0.5 - 0.15 * S;
        const dish = markNamedPart(makeMesh('offering_dish', makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.042 * S, 0.022 * S],
            [0.082 * S, 0.032 * S], [0.076 * S, 0.042 * S], [0.036 * S, 0.032 * S], [0, 0.028 * S]
        ], 12), matBrass));
        dish.position.set(dishX, L.seatY - 0.006 * S, dishZ);
        plinthGroup.add(dish);

        const mochiGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 });
        const mochiBot = makeMesh('offering_mochi_bot', mochiGeo, matPaper);
        mochiBot.position.set(dishX, L.seatY + 0.036 * S, dishZ);
        const mochiTop = makeMesh('offering_mochi_top', mochiGeo, matPaper);
        mochiTop.scale.set(0.76, 0.76, 0.76);
        mochiTop.position.set(dishX, L.seatY + 0.064 * S, dishZ);
        plinthGroup.add(mochiBot, mochiTop);
        mochiGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.seatY, L.capD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.seatY + 0.99 * S, -0.24 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthGroup, { name: 'col_kitsune_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(foxGroup, { name: 'col_kitsune_statue', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}