// Asset: moss_ancient_tortoise_caravan | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Ancient moss-covered giant tortoise mount carrying a tiered wooden nomad caravan howdah.
// Supports 4 caravan tiers (0: wild moss tortoise -> 3: grand nomad sanctuary) with articulated limbs, neck, jaw, tail, stirrups, and lanterns.

export const meta = {
    id: 'moss_ancient_tortoise_caravan',
    name: 'Moss-Covered Ancient Tortoise Caravan',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'mobile_camp'],
    sceneTags: ['mount', 'tortoise', 'caravan', 'moss', 'fantasy', 'quadruped', 'nomad'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_moss', options: ['forest_moss', 'autumn_lichen', 'swamp_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.85, min: 1.60, max: 2.10, step: 0.05 },
        shellDomeHeight: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.76, step: 0.04 },
        caravanTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forest Merchant Caravan',
            values: { colorway: 'forest_moss', accentColor: '', bodyLength: 1.85, shellDomeHeight: 0.62, caravanTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Moss Tortoise',
            values: { colorway: 'forest_moss', accentColor: '', bodyLength: 1.60, shellDomeHeight: 0.48, caravanTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Nomad Sanctuary',
            values: { colorway: 'autumn_lichen', accentColor: '', bodyLength: 2.10, shellDomeHeight: 0.76, caravanTier: 3, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern-Lit Night Caravan',
            values: { colorway: 'swamp_jade', accentColor: '#FF9E2C', bodyLength: 1.85, shellDomeHeight: 0.64, caravanTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Timber Deck',
            values: { colorway: 'autumn_lichen', accentColor: '#00E5FF', bodyLength: 1.95, shellDomeHeight: 0.56, caravanTier: 1, nightMode: false, scale: 1.02 }
        }
    },
    relatedAssets: ['nomad_caravan_merchant', 'mossy_waystone_shrine', 'brass_travel_lantern', 'wooden_expedition_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCurvedPatch, makeTaperedTube, makeSubdividedSheet, makeVaultedChestBox, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_moss', 'autumn_lichen', 'swamp_jade'], 'forest_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.60, 2.10, 1.85);
    const shellDomeHeight = clamp(options.shellDomeHeight, 0.48, 0.76, 0.62);
    const caravanTier = clampInt(options.caravanTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, shellDomeHeight, caravanTier, nightMode, scale: S });

    const PALETTES = {
        forest_moss: {
            skin: '#5D6B4F',
            plastron: '#C8B894',
            shell: '#4B5246',
            moss: '#4D8A3E',
            mossLight: '#6CA64C',
            wood: '#8D5F38',
            woodDark: '#5B3B21',
            canopy: '#D9C7A3',
            canopyStripe: '#A8423B',
            leather: '#5A3A22',
            brass: '#D4A24C',
            stone: '#77807E',
            glow: '#FF9E2C'
        },
        autumn_lichen: {
            skin: '#68624B',
            plastron: '#D1BF97',
            shell: '#534C42',
            moss: '#7E8C3B',
            mossLight: '#B58B3B',
            wood: '#945B32',
            woodDark: '#57331B',
            canopy: '#E4D4B5',
            canopyStripe: '#B84A32',
            leather: '#5C3820',
            brass: '#D9A74A',
            stone: '#827B72',
            glow: '#FF9E2C'
        },
        swamp_jade: {
            skin: '#445C56',
            plastron: '#B7B89E',
            shell: '#354544',
            moss: '#367A5B',
            mossLight: '#58A378',
            wood: '#755339',
            woodDark: '#473120',
            canopy: '#C7D3C5',
            canopyStripe: '#2F6C7A',
            leather: '#483223',
            brass: '#C99E4E',
            stone: '#667577',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.56 * S,
        chestRy: 0.32 * S,
        hipY: 0.62 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        saddleZ: 0.04 * S,
        headLen: 0.44 * S,
        neckH: 0.24 * S,
        neckFwd: 0.36 * S,
        shellRx: 0.72 * S,
        shellRz: bodyLength * 0.54 * S,
        shellH: shellDomeHeight * S,
        shellBaseY: 0.06 * S,
        deckW: 0.94 * S,
        deckD: bodyLength * 0.62 * S,
        deckH: 0.075 * S,
        deckY: 0.06 * S + shellDomeHeight * 0.86 * S,
        postH: 0.56 * S,
        canopyRise: 0.34 * S,
        caravanTier
    });

    const matSkin = makeMat('mat_tortoise_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matPlastron = makeMat('mat_tortoise_plastron', 'secondary_trim', {
        color: pal.plastron, roughness: 0.76, metalness: 0.02, microKind: 'horn_bone'
    });
    const matShell = makeMat('mat_tortoise_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.84, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_tortoise_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matMossLight = makeMat('mat_tortoise_moss_light', 'cloth_accent', {
        color: pal.mossLight, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_caravan_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_caravan_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood'
    });
    const matCanopy = makeMat('mat_caravan_canopy', 'cloth_accent', {
        color: pal.canopy, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matCanopyStripe = makeMat('mat_caravan_stripe', 'cloth_accent', {
        color: pal.canopyStripe, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_caravan_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_caravan_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matStone = makeMat('mat_ancient_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF4FF', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_caravan_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_caravan_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#5B3B21';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#E4D4B5';
        ctx.lineWidth = 3;
        ctx.strokeRect(30, 30, w - 60, h - 60);
        ctx.fillStyle = '#FFF2D6';
        ctx.font = 'bold 48px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MOSSBACK', w * 0.5, h * 0.40, w - 96);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 30px Georgia, serif';
        ctx.fillText('TRADING CO.', w * 0.5, h * 0.68, w - 96);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tortoise_skin) matByName.mat_tortoise_skin.color.set(p.skin);
        if (matByName.mat_tortoise_plastron) matByName.mat_tortoise_plastron.color.set(p.plastron);
        if (matByName.mat_tortoise_shell) matByName.mat_tortoise_shell.color.set(p.shell);
        if (matByName.mat_tortoise_moss) matByName.mat_tortoise_moss.color.set(p.moss);
        if (matByName.mat_tortoise_moss_light) matByName.mat_tortoise_moss_light.color.set(p.mossLight);
        if (matByName.mat_caravan_wood) matByName.mat_caravan_wood.color.set(p.wood);
        if (matByName.mat_caravan_wood_dark) matByName.mat_caravan_wood_dark.color.set(p.woodDark);
        if (matByName.mat_caravan_canopy) matByName.mat_caravan_canopy.color.set(p.canopy);
        if (matByName.mat_caravan_stripe) matByName.mat_caravan_stripe.color.set(p.canopyStripe);
        if (matByName.mat_caravan_leather) matByName.mat_caravan_leather.color.set(p.leather);
        if (matByName.mat_caravan_brass) matByName.mat_caravan_brass.color.set(p.brass);
        if (matByName.mat_ancient_stone) matByName.mat_ancient_stone.color.set(p.stone);
        if (matByName.mat_caravan_glow) {
            matByName.mat_caravan_glow.color.set(g);
            setDayEmissive(matByName.mat_caravan_glow, g, 0.30);
            setNightEmissive(matByName.mat_caravan_glow, g, 1.55);
        }
    });

    // ---- 1. Root Body Pivot & Anatomical Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-24, 24], z: [-10, 10] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 1.06, 0.94, 0.03 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.04, bellyFlat: 0.42
    });
    const torsoMesh = markNamedPart(makeMesh('tortoise_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matSkin));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral Plastron Plates (kept strictly inside [-0.72*halfL, +0.72*halfL])
    const plastronGeo = makeCurvedPatch(L.chestRx * 1.52, L.len * 0.68, 0.055 * S, 0.35, 0.12, { segX: 6, segY: 3, oval: 0.38 });
    const plastronMesh = markNamedPart(makeMesh('tortoise_plastron', plastronGeo, matPlastron));
    plastronMesh.rotation.x = Math.PI * 0.5;
    plastronMesh.position.set(0, sMid.botY + 0.025 * S, 0);
    bodyPivot.add(plastronMesh);

    // ---- 2. Ancient Moss-Covered Carapace Dome & Scutes ----
    const shellProfile = [
        [0.0, 0.0],
        [0.98, 0.0],
        [1.04, 0.07],
        [0.97, 0.17],
        [0.90, 0.36],
        [0.78, 0.58],
        [0.60, 0.79],
        [0.36, 0.94],
        [0.14, 0.995],
        [0.0, 1.0]
    ];
    const shellGeo = makeLatheProfile(shellProfile, 22, [L.shellRx, L.shellH, L.shellRz], 34);
    const shellMesh = markNamedPart(makeMesh('tortoise_carapace', shellGeo, matShell));
    shellMesh.position.set(0, L.shellBaseY, -0.02 * S);
    bodyPivot.add(shellMesh);

    // Stepped Marginal Rim Collar
    const rimProfile = [
        [0.0, 0.0],
        [1.02, 0.0],
        [1.08, 0.055],
        [1.04, 0.125],
        [0.94, 0.145],
        [0.0, 0.145]
    ];
    const rimGeo = makeLatheProfile(rimProfile, 22, [L.shellRx * 0.99, L.shellH * 0.92, L.shellRz * 0.99], 28);
    const rimMesh = makeMesh('tortoise_carapace_rim', rimGeo, matPlastron);
    rimMesh.position.set(0, L.shellBaseY - 0.014 * S, -0.02 * S);
    bodyPivot.add(rimMesh);

    // Faceted Scute Bosses on Shell Flanks (avoiding saddle center on tier 0)
    const scuteAngles = [
        { ang: 0.42, elev: 0.44, r: 0.17 },
        { ang: 1.08, elev: 0.46, r: 0.18 },
        { ang: 1.74, elev: 0.45, r: 0.17 },
        { ang: 2.38, elev: 0.42, r: 0.16 },
        { ang: -0.42, elev: 0.44, r: 0.17 },
        { ang: -1.08, elev: 0.46, r: 0.18 },
        { ang: -1.74, elev: 0.45, r: 0.17 },
        { ang: -2.38, elev: 0.42, r: 0.16 },
        { ang: 0.0, elev: 0.48, r: 0.16 },
        { ang: Math.PI, elev: 0.46, r: 0.17 }
    ];
    scuteAngles.forEach((sc, idx) => {
        const radialScale = Math.cos(sc.elev * 1.15);
        const sx = Math.sin(sc.ang) * L.shellRx * radialScale * 0.93;
        const sz = Math.cos(sc.ang) * L.shellRz * radialScale * 0.93 - 0.02 * S;
        const sy = L.shellBaseY + Math.sin(sc.elev * 1.35) * L.shellH * 0.88;
        const rawScute = makeSmoothBlob(sc.r * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.0, scaleX: 1.12, scaleY: 0.48, scaleZ: 1.15, seed: 40 + idx });
        const scuteGeo = bakeConvexEdgeHighlight(makeFaceted(rawScute), 0.14, 0.25);
        const scute = makeMesh(`shell_scute_${idx + 1}`, scuteGeo, matShell);
        scute.position.set(sx, sy, sz);
        scute.rotation.set(Math.cos(sc.ang) * 0.58 + (rand() - 0.5) * 0.08, sc.ang, -Math.sin(sc.ang) * 0.58 + (rand() - 0.5) * 0.08);
        bodyPivot.add(scute);
    });

    // Ancient Moss Cushions & Foliage Tufts Clinging to Carapace
    const mossPatches = [
        { x: 0.48, y: 0.54, z: 0.36, rx: 0.22, ry: 0.08, rz: 0.26, light: false },
        { x: -0.52, y: 0.50, z: 0.12, rx: 0.24, ry: 0.09, rz: 0.28, light: true },
        { x: 0.46, y: 0.48, z: -0.34, rx: 0.25, ry: 0.09, rz: 0.24, light: true },
        { x: -0.44, y: 0.56, z: -0.42, rx: 0.21, ry: 0.08, rz: 0.22, light: false },
        { x: 0.18, y: 0.38, z: 0.72, rx: 0.19, ry: 0.07, rz: 0.16, light: false },
        { x: -0.16, y: 0.36, z: -0.74, rx: 0.22, ry: 0.08, rz: 0.18, light: true },
        { x: 0.58, y: 0.24, z: -0.04, rx: 0.17, ry: 0.07, rz: 0.24, light: false },
        { x: -0.56, y: 0.26, z: 0.36, rx: 0.16, ry: 0.07, rz: 0.20, light: false }
    ];
    mossPatches.forEach((mp, idx) => {
        const px = mp.x * L.shellRx * 0.96;
        const py = L.shellBaseY + mp.y * L.shellH;
        const pz = mp.z * L.shellRz * 0.96 - 0.02 * S;
        const blobGeo = makeSmoothBlob(0.14 * S, {
            wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6,
            scaleX: mp.rx / 0.14, scaleY: mp.ry / 0.14, scaleZ: mp.rz / 0.14, seed: 100 + idx
        });
        const mossMesh = makeMesh(`shell_moss_${idx + 1}`, blobGeo, mp.light ? matMossLight : matMoss);
        mossMesh.position.set(px, py, pz);
        mossMesh.rotation.set((rand() - 0.5) * 0.22, rand() * Math.PI, (rand() - 0.5) * 0.22);
        bodyPivot.add(mossMesh);

        if (idx % 2 === 0) {
            const clump = makeGroundFoliageClump(`shell_fern_${idx + 1}`, idx === 0 ? matMossLight : matMoss, {
                blades: 5, width: 0.055 * S, height: 0.15 * S, tiltDeg: 32
            });
            clump.position.set(px * 0.96, py + mp.ry * 0.38 * S, pz * 0.96);
            clump.rotation.y = rand() * Math.PI * 2;
            bodyPivot.add(clump);
        }
    });

    // Ancient Stone Rune Medallions on Front & Rear Carapace Slopes
    for (const [tag, zSign] of [['front', 1], ['rear', -1]]) {
        const stoneBase = makeMesh(`shell_rune_stone_${tag}`, makeRoundedBox(0.20 * S, 0.16 * S, 0.055 * S, 0.018 * S, 2, 2.3), matStone);
        stoneBase.position.set(0, L.shellBaseY + L.shellH * 0.38, zSign * L.shellRz * 0.86 - 0.02 * S);
        stoneBase.rotation.x = zSign * 0.62;
        bodyPivot.add(stoneBase);

        const runeCore = makeMesh(`shell_rune_glow_${tag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.022 * S, 0.008 * S, 1, 2.4), matGlow);
        runeCore.position.set(0, 0, zSign * 0.024 * S);
        runeCore.rotation.z = Math.PI * 0.25;
        stoneBase.add(runeCore);
    }

    // ---- 3. Skinned Neck, Wise Ancient Head & Articulated Jaw ----
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.25 * S,
        craniumH: 0.22 * S,
        snoutW: 0.175 * S,
        snoutH: 0.155 * S,
        snoutDrop: 0.022 * S,
        browRidge: 0.18
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matSkin, {
        scale: S, name: 'tortoise_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.175 * S, rMid: 0.142 * S, rTip: 0.112 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });
    for (let i = 0; i < 3; i++) {
        const u = 0.24 + i * 0.22;
        const throatInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.006 * S);
        const fold = makeMesh(`neck_throat_fold_${i + 1}`, makeRoundedBox(0.14 * S, 0.038 * S, 0.055 * S, 0.014 * S, 1, 2.5), matPlastron);
        fold.position.set(...throatInfo.localPos);
        fold.rotation.x = throatInfo.rotX;
        throatInfo.bone.add(fold);

        const dorsalInfo = neckRes.evalNeckAt(u, 0.008 * S);
        const neckMoss = makeMesh(`neck_moss_tuft_${i + 1}`, makeSmoothBlob(0.036 * S, { wSeg: 7, hSeg: 5, amp: 0.16, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.2, seed: 20 + i }), matMoss);
        neckMoss.position.set(...dorsalInfo.localPos);
        dorsalInfo.bone.add(neckMoss);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 28], y: [-38, 38], z: [-14, 14] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.14, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('tortoise_head', makeCreatureHeadLoft(headSpec), matSkin));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matSkin, trim: matPlastron, horn: matBrass, nostril: matLeather, gum: matLeather
    }, {
        faceHost: headOffset, archetypeRole: 'draconic',
        pupilShape: 'round', irisColor: '#E0A83C',
        browFierceness: 0.14, hasArticulatedJaw: true, fangPairs: 0
    });

    if (caravanTier >= 3) {
        const chamfron = makeMesh('tortoise_brow_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.64, clearance: 0.014 * S, thickness: 0.014 * S, spanAngleDeg: 70
        }), matBrass);
        headOffset.add(chamfron);
    }
    const browCharm = makeMesh('tortoise_brow_charm', makeRoundedBox(0.044 * S, 0.044 * S, 0.024 * S, 0.010 * S, 1, 2.4), matGlow);
    browCharm.position.set(0, (caravanTier >= 3 ? 0.125 : 0.104) * S, L.headLen * 0.28);
    browCharm.rotation.z = Math.PI * 0.25;
    headOffset.add(browCharm);

    // ---- 4. Four Columnar Tortoise Legs (Strict +X Sign Law) ----
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY;
    let rearLegLen = L.hipY;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -16;
        const lowerX = isFront ? -14 : 34;
        const ankleX = isFront ? 4 : -18;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.16 * S,
                rJoint: 0.13 * S,
                rEnd: 0.11 * S,
                chubbyFlare: 0.20,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.80), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            if (caravanTier >= 2) {
                const cuff = makeMesh(`leg_cuff_${prefix}${side}`, makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.56, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.010 * S
                }), matLeather);
                leg.lowerAttachFrame.add(cuff);
            }

            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'reptile_talon', {
                primary: matSkin, claw: matPlastron, pad: matLeather
            }, { scale: S * 1.18 });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);
        }
    }

    // ---- 5. Short Stout Tortoise Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSkin, {
        scale: S, style: 'terrestrial', name: 'tortoise_tail',
        points: [[0, 0, 0], [0, -0.06 * S, -0.15 * S], [0, -0.10 * S, -0.30 * S]],
        radii: [0.092 * S, 0.060 * S, 0.022 * S], boneCount: 2, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 22], y: [-28, 28] } });
    }

    // ---- 6. Harness Saddle & Tiered Wooden Caravan Howdah ----
    bodyPivot.add(makeMesh('tortoise_cinch_pad', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.34 * S, L.saddleZ + 0.34 * S, {
        thickness: 0.022 * S, clearance: 0.012 * S
    }), matLeather));

    let riderSeatPos = [0, L.shellBaseY + L.shellH + 0.04 * S, L.saddleZ];
    let howdahGroup = null;

    if (caravanTier === 0) {
        const mossSeatPad = markNamedPart(makeMesh('wild_saddle_cushion', makeRoundedBox(0.38 * S, 0.065 * S, 0.42 * S, 0.022 * S, 2, 2.4), matLeather));
        mossSeatPad.position.set(0, L.shellBaseY + L.shellH + 0.012 * S, L.saddleZ);
        bodyPivot.add(mossSeatPad);
        riderSeatPos = [0, L.shellBaseY + L.shellH + 0.048 * S, L.saddleZ];
    }

    if (caravanTier >= 1) {
        howdahGroup = makeGroup('caravan_howdah_group');
        bodyPivot.add(howdahGroup);

        // 4 Timber Cradle Supports Embedding Deeply Into Carapace Dome
        const cradleXs = [-L.deckW * 0.36, L.deckW * 0.36];
        const cradleZs = [-L.deckD * 0.36, L.deckD * 0.36];
        cradleXs.forEach((cx, ix) => {
            cradleZs.forEach((cz, iz) => {
                const strut = makeStrutBetween(`howdah_cradle_${ix}_${iz}`, [cx * 1.12, L.shellBaseY + L.shellH * 0.56, cz * 1.06], [cx, L.deckY, cz], [0.055 * S, 0.048 * S], matWoodDark, { embed: 0.03 * S });
                howdahGroup.add(strut);
            });
        });

        // Main Stepped Timber Deck & Brass Corner Brackets
        const deckBase = markNamedPart(makeMesh('caravan_deck_base', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.016 * S, 2, 2.3), matWood));
        deckBase.position.set(0, L.deckY, -0.02 * S);
        howdahGroup.add(deckBase);

        const deckTrim = makeMesh('caravan_deck_trim', makeRoundedBox(L.deckW + 0.032 * S, L.deckH * 0.56, L.deckD + 0.032 * S, 0.012 * S, 2, 2.3), matWoodDark);
        deckTrim.position.set(0, L.deckY - L.deckH * 0.24, -0.02 * S);
        howdahGroup.add(deckTrim);

        // 4 Corner Posts & Side/Rear Railings (stepped clearances to prevent Z-fighting)
        const postX = L.deckW * 0.44;
        const postFrontZ = L.deckD * 0.43 - 0.02 * S;
        const postRearZ = -L.deckD * 0.43 - 0.02 * S;
        const railH = 0.24 * S;
        const postHeight = caravanTier >= 2 ? L.postH : 0.34 * S;
        const postCoords = [
            ['fl', postX, postFrontZ],
            ['fr', -postX, postFrontZ],
            ['rl', postX, postRearZ],
            ['rr', -postX, postRearZ]
        ];
        postCoords.forEach(([tag, px, pz]) => {
            const post = makeMesh(`caravan_post_${tag}`, makeRoundedBox(0.068 * S, postHeight, 0.068 * S, 0.014 * S, 2, 2.3), matWoodDark);
            post.position.set(px, L.deckY + postHeight * 0.5 + 0.01 * S, pz);
            howdahGroup.add(post);

            const collar = makeMesh(`caravan_post_collar_${tag}`, makeRoundedBox(0.084 * S, 0.042 * S, 0.084 * S, 0.010 * S, 1, 2.4), matBrass);
            collar.position.set(px, L.deckY + 0.048 * S, pz);
            howdahGroup.add(collar);
        });

        // Side & Rear Railings (inset width so zero coplanar overlap with posts)
        const sideRailLen = (postFrontZ - postRearZ) - 0.056 * S;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const topRail = makeMesh(`caravan_rail_top_${side}`, makeRoundedBox(0.044 * S, 0.046 * S, sideRailLen, 0.010 * S, 1, 2.3), matWood);
            topRail.position.set(sgn * postX, L.deckY + railH, -0.02 * S);
            howdahGroup.add(topRail);

            const midPanel = makeMesh(`caravan_rail_panel_${side}`, makeRoundedBox(0.028 * S, 0.13 * S, sideRailLen - 0.016 * S, 0.008 * S, 1, 2.2), matWoodDark);
            midPanel.position.set(sgn * postX, L.deckY + railH * 0.52, -0.02 * S);
            howdahGroup.add(midPanel);
        }
        const rearRailW = postX * 2 - 0.056 * S;
        const rearRail = makeMesh('caravan_rail_rear', makeRoundedBox(rearRailW, 0.052 * S, 0.046 * S, 0.010 * S, 1, 2.3), matWood);
        rearRail.position.set(0, L.deckY + railH + 0.012 * S, postRearZ);
        howdahGroup.add(rearRail);

        const rearBoard = makeMesh('caravan_rear_board', makeRoundedBox(rearRailW - 0.02 * S, 0.14 * S, 0.032 * S, 0.008 * S, 1, 2.2), matWoodDark);
        rearBoard.position.set(0, L.deckY + railH * 0.52, postRearZ);
        howdahGroup.add(rearBoard);

        // Front Merchant Driver's Bench (open & unobstructed for rider_seat)
        const benchZ = postFrontZ - 0.16 * S;
        const benchBase = makeMesh('caravan_driver_bench', makeRoundedBox(0.46 * S, 0.13 * S, 0.24 * S, 0.018 * S, 2, 2.3), matWoodDark);
        benchBase.position.set(0, L.deckY + 0.09 * S, benchZ);
        howdahGroup.add(benchBase);

        const benchCushion = makeMesh('caravan_driver_cushion', makeRoundedBox(0.42 * S, 0.055 * S, 0.22 * S, 0.018 * S, 2, 2.5), matLeather);
        benchCushion.position.set(0, L.deckY + 0.172 * S, benchZ);
        howdahGroup.add(benchCushion);
        riderSeatPos = [0, L.deckY + 0.205 * S, benchZ];

        // Rear Vaulted Expedition Chest on Deck
        const chest = markNamedPart(makeMesh('caravan_rear_chest', makeVaultedChestBox(0.44 * S, 0.46 * S, 0.24 * S, 0.28 * S, 0.30 * S, 0.09 * S), matWood));
        chest.position.set(0, L.deckY + 0.15 * S, postRearZ + 0.21 * S);
        howdahGroup.add(chest);

        const chestClasp = makeMesh('caravan_chest_clasp', makeRoundedBox(0.065 * S, 0.075 * S, 0.032 * S, 0.008 * S, 1, 2.4), matBrass);
        chestClasp.position.set(0, L.deckY + 0.21 * S, postRearZ + 0.36 * S);
        howdahGroup.add(chestClasp);

        // Hero Asymmetric Accent #1: Rolled Expedition Bedroll on Right Flank
        buildSaddleBedroll('caravan_bedroll_r', torsoSpec, { cloth: matCanopyStripe, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // ---- Tier 2+: Arched Canvas Canopy, Merchant Signboard, Swinging Lanterns & Side Keg ----
        if (caravanTier >= 2) {
            const canopyFrontZ = benchZ - 0.18 * S;
            const canopyRearZ = postRearZ - 0.02 * S;
            const canopyMidZ = (canopyFrontZ + canopyRearZ) * 0.5;
            const canopyLen = canopyFrontZ - canopyRearZ;
            const eaveY = L.deckY + L.postH;

            // 3 Arched Wooden Canopy Ribs
            const ribZs = [canopyFrontZ - 0.02 * S, canopyMidZ, canopyRearZ + 0.02 * S];
            ribZs.forEach((rz, idx) => {
                const ribPts = [
                    [-postX, eaveY - 0.02 * S, rz],
                    [-postX * 0.90, eaveY + L.canopyRise * 0.58, rz],
                    [-postX * 0.42, eaveY + L.canopyRise * 0.96, rz],
                    [0, eaveY + L.canopyRise, rz],
                    [postX * 0.42, eaveY + L.canopyRise * 0.96, rz],
                    [postX * 0.90, eaveY + L.canopyRise * 0.58, rz],
                    [postX, eaveY - 0.02 * S, rz]
                ];
                const ribMesh = makeMesh(`caravan_canopy_rib_${idx + 1}`, makeTaperedTube(ribPts, 0.028 * S, 14, 8), matWoodDark);
                howdahGroup.add(ribMesh);
            });

            // Curved Draped Canvas Canopy Roof
            const canopyGeo = makeSubdividedSheet(L.deckW * 1.18, canopyLen + 0.08 * S, 0.026 * S, {
                segX: 12, segY: 8, wrapCurvX: 1.55, pleatAmp: 0.012 * S, pleatCount: 4, centered: true
            });
            const canopyMesh = markNamedPart(makeMesh('caravan_canopy_cloth', canopyGeo, matCanopy));
            canopyMesh.rotation.x = Math.PI * 0.5;
            canopyMesh.position.set(0, eaveY + L.canopyRise + 0.016 * S, canopyMidZ);
            canopyMesh.receiveShadow = false;
            howdahGroup.add(canopyMesh);

            // Accent Center Canopy Stripe Band
            const stripeGeo = makeSubdividedSheet(L.deckW * 1.20, canopyLen * 0.34, 0.022 * S, {
                segX: 12, segY: 4, wrapCurvX: 1.55, centered: true
            });
            const stripeMesh = makeMesh('caravan_canopy_stripe', stripeGeo, matCanopyStripe);
            stripeMesh.rotation.x = Math.PI * 0.5;
            stripeMesh.position.set(0, eaveY + L.canopyRise + 0.026 * S, canopyMidZ);
            howdahGroup.add(stripeMesh);

            // Painted Merchant Signboard + 512px Canvas Decal on Left Side Rail
            const signBoard = makeMesh('caravan_signboard', makeRoundedBox(0.036 * S, 0.19 * S, 0.40 * S, 0.008 * S, 1, 2.3), matWoodDark);
            signBoard.position.set(postX + 0.042 * S, L.deckY + railH * 0.64, canopyMidZ);
            howdahGroup.add(signBoard);
            mountSurfaceDecal('caravan_sign_decal', signBoard, matSignDecal, [0.36 * S, 0.16 * S], {
                face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto'
            });

            // Hero Asymmetric Accent #2: Left-Side Hanging Supply Keg
            const kegProfile = [
                [0, -0.14 * S], [0.075 * S, -0.14 * S], [0.105 * S, -0.06 * S],
                [0.112 * S, 0], [0.105 * S, 0.06 * S], [0.075 * S, 0.14 * S], [0, 0.14 * S]
            ];
            const kegMesh = makeMesh('caravan_side_keg_l', makeLatheProfile(kegProfile, 12, null, 28), matWood);
            kegMesh.rotation.x = Math.PI * 0.5;
            kegMesh.position.set(postX + 0.11 * S, L.deckY + 0.04 * S, postFrontZ - 0.18 * S);
            howdahGroup.add(kegMesh);

            for (const zBand of [-0.075 * S, 0.075 * S]) {
                const hoop = makeMesh(`caravan_keg_hoop_${zBand > 0 ? 'f' : 'r'}`, makeRoundedBox(0.224 * S, 0.224 * S, 0.022 * S, 0.095 * S, 1, 2.8), matBrass);
                hoop.position.set(postX + 0.11 * S, L.deckY + 0.04 * S, postFrontZ - 0.18 * S + zBand);
                howdahGroup.add(hoop);
            }

            // Articulated Swinging Brass Lanterns (Front-Left & Rear-Right Diagonal Asymmetry)
            const lanternSpecs = [
                { id: 'fl', x: postX + 0.13 * S, y: eaveY - 0.02 * S, z: postFrontZ + 0.04 * S, postX: postX, postZ: postFrontZ },
                { id: 'rr', x: -postX - 0.12 * S, y: eaveY - 0.04 * S, z: postRearZ - 0.04 * S, postX: -postX, postZ: postRearZ }
            ];
            lanternSpecs.forEach((ls) => {
                const arm = makeStrutBetween(`lantern_bracket_${ls.id}`, [ls.postX, ls.y + 0.02 * S, ls.postZ], [ls.x, ls.y + 0.02 * S, ls.z], 0.016 * S, matBrass, { embed: 0.02 * S });
                howdahGroup.add(arm);

                const lPivot = markNamedPart(mountPivotAtLocal(`lantern_${ls.id}_pivot`, bodyPivot, [ls.x, ls.y, ls.z], {
                    role: 'lantern_swing', order: 'XYZ', axes: ['x', 'z'],
                    limitsDeg: { x: [-28, 28], z: [-28, 28] }
                }));
                const cap = makeMesh(`lantern_cap_${ls.id}`, makeLatheProfile([
                    [0, 0], [0.068 * S, -0.032 * S], [0.074 * S, -0.052 * S], [0, -0.052 * S]
                ], 8), matBrass);
                lPivot.add(cap);

                const core = makeMesh(`lantern_core_${ls.id}`, makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleY: 1.35 }), matGlow);
                core.position.set(0, -0.105 * S, 0);
                lPivot.add(core);

                const glass = makeMesh(`lantern_glass_${ls.id}`, makeLatheProfile([
                    [0, -0.048 * S], [0.056 * S, -0.048 * S], [0.062 * S, -0.11 * S], [0.050 * S, -0.165 * S], [0, -0.165 * S]
                ], 8), matGlass);
                lPivot.add(glass);

                const bot = makeMesh(`lantern_bot_${ls.id}`, makeLatheProfile([
                    [0, -0.16 * S], [0.064 * S, -0.16 * S], [0.052 * S, -0.195 * S], [0, -0.21 * S]
                ], 8), matBrass);
                lPivot.add(bot);
            });

            // ---- Tier 3: Grand Nomad Sanctuary (Roof Rack, Chimney Brazier, Ridge Finial & Hanging Crates) ----
            if (caravanTier >= 3) {
                const roofTopY = eaveY + L.canopyRise + 0.04 * S;
                const rackFrame = makeMesh('sanctuary_roof_rack', makeRoundedBox(0.56 * S, 0.048 * S, canopyLen * 0.62, 0.012 * S, 1, 2.3), matBrass);
                rackFrame.position.set(0, roofTopY, canopyMidZ);
                howdahGroup.add(rackFrame);

                const roofPackA = makeMesh('sanctuary_roof_pack_a', makeRoundedBox(0.32 * S, 0.14 * S, 0.24 * S, 0.038 * S, 2, 2.4), matLeather);
                roofPackA.position.set(-0.08 * S, roofTopY + 0.08 * S, canopyMidZ + 0.06 * S);
                roofPackA.rotation.y = 0.12;
                howdahGroup.add(roofPackA);

                const roofPackB = makeMesh('sanctuary_roof_pack_b', makeRoundedBox(0.24 * S, 0.12 * S, 0.20 * S, 0.032 * S, 2, 2.4), matCanopyStripe);
                roofPackB.position.set(0.14 * S, roofTopY + 0.072 * S, canopyMidZ - 0.10 * S);
                roofPackB.rotation.y = -0.18;
                howdahGroup.add(roofPackB);

                // Asymmetric Brass Chimney Stove on Rear-Left Corner
                const chimneyGeo = makeLatheProfile([
                    [0, 0], [0.056 * S, 0], [0.048 * S, 0.26 * S], [0.074 * S, 0.30 * S],
                    [0.068 * S, 0.34 * S], [0.042 * S, 0.34 * S], [0, 0.32 * S]
                ], 10);
                const chimney = makeMesh('sanctuary_chimney', chimneyGeo, matBrass);
                chimney.position.set(postX * 0.62, roofTopY - 0.06 * S, canopyRearZ + 0.12 * S);
                howdahGroup.add(chimney);

                const ember = makeMesh('sanctuary_chimney_ember', makeSmoothBlob(0.032 * S, { wSeg: 7, hSeg: 5 }), matGlow);
                ember.position.set(postX * 0.62, roofTopY + 0.25 * S, canopyRearZ + 0.12 * S);
                howdahGroup.add(ember);

                // Carved Brass Ridge Finial at Canopy Front Apex
                const finial = makeMesh('sanctuary_ridge_finial', makeLatheProfile([
                    [0, 0], [0.042 * S, 0.02 * S], [0.022 * S, 0.09 * S], [0.048 * S, 0.14 * S], [0, 0.21 * S]
                ], 10), matBrass);
                finial.position.set(0, eaveY + L.canopyRise + 0.02 * S, canopyFrontZ);
                howdahGroup.add(finial);
            }
        }
    }

    // ---- 7. Mandatory Mount Sockets, Swinging Stirrups & Analytical Colliders ----
    addSocket('rider_seat', bodyPivot, riderSeatPos, [0, 0, 0], { accepts: ['character_rider'] });

    const stirrupDrop = 0.38 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = markNamedPart(mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (L.shellRx * 0.88), L.shellBaseY + L.shellH * 0.54, L.saddleZ + 0.18 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-15, 25] }
        }));
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.032 * S, stirrupDrop, 0.048 * S, 0.008 * S, 1, 2.4), matLeather);
        strap.position.set(0, -stirrupDrop * 0.5, 0);
        stPivot.add(strap);

        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.038 * S, 0.085 * S, 0.105 * S, 0.014 * S, 1, 2.5), matBrass);
        iron.position.set(0, -stirrupDrop, 0);
        stPivot.add(iron);

        addSocket(`stirrup_${side}`, stPivot, [0, -stirrupDrop - 0.02 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.095 * S, -0.02 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (L.shellRx * 0.94), L.shellBaseY + L.shellH * 0.42, L.saddleZ - 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.145 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset, [0, -0.04 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    if (caravanTier >= 1) {
        addSocket('cargo_slot_1', bodyPivot, [0, L.deckY + 0.08 * S, -L.deckD * 0.06], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(animGroup, { name: 'col_tortoise_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    if (howdahGroup) {
        addAutoCollider(howdahGroup, { name: 'col_caravan_howdah', type: 'box', parentNode: bodyPivot, layer: 'creature', pad: 0.02 * S });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((L.shellRx * 1.76).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(stirrupDrop.toFixed(4))
        }
    });
}