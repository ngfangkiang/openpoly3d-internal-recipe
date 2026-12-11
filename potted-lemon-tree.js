// Asset: potted_lemon_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Potted Mediterranean Lemon Tree in sculpted terracotta/ceramic planter with branching bark trunk,
// layered vinyl cloud-puff citrus foliage, glossy dimpled lemons, blossoms, and night fairy lights.

export const meta = {
    id: 'potted_lemon_tree',
    name: 'Potted Lemon Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.58,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['decorative_foliage', 'night_lights', 'equippable_sockets'],
    sceneTags: ['lemon_tree', 'potted_plant', 'citrus', 'botanical', 'terracotta', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'terracotta_sunny',
            options: ['terracotta_sunny', 'cobalt_amalfi', 'sage_ceramic']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 1.02, step: 0.06 },
        canopySpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasBlossomsAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunny Terracotta Citrus',
            values: {
                colorway: 'terracotta_sunny',
                accentColor: '',
                trunkHeight: 0.78,
                canopySpread: 1.0,
                hasBlossomsAndTag: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Patio Sapling',
            values: {
                colorway: 'sage_ceramic',
                accentColor: '',
                trunkHeight: 0.58,
                canopySpread: 0.85,
                hasBlossomsAndTag: false,
                nightMode: false,
                scale: 0.8
            }
        },
        grand_max: {
            label: 'Grand Amalfi Orchard',
            values: {
                colorway: 'cobalt_amalfi',
                accentColor: '',
                trunkHeight: 1.02,
                canopySpread: 1.2,
                hasBlossomsAndTag: true,
                nightMode: false,
                scale: 1.25
            }
        },
        night_or_state: {
            label: 'Evening Courtyard Glow',
            values: {
                colorway: 'terracotta_sunny',
                accentColor: '#FFB347',
                trunkHeight: 0.84,
                canopySpread: 1.05,
                hasBlossomsAndTag: true,
                nightMode: true,
                scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Wide Pruned Bonsai',
            values: {
                colorway: 'cobalt_amalfi',
                accentColor: '',
                trunkHeight: 0.72,
                canopySpread: 1.15,
                hasBlossomsAndTag: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: ['terracotta_olive_planter', 'wooden_garden_bench', 'copper_watering_can', 'mediterranean_stone_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeBeveledExtrude, makeBranchingTree,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_sunny', 'cobalt_amalfi', 'sage_ceramic'], 'terracotta_sunny');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 0.58, 1.02, 0.78);
    const canopySpread = clamp(options.canopySpread, 0.8, 1.25, 1.0);
    const hasBlossomsAndTag = options.hasBlossomsAndTag !== undefined ? Boolean(options.hasBlossomsAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.3, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        trunkHeight,
        canopySpread,
        hasBlossomsAndTag,
        nightMode,
        scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        terracotta_sunny: {
            pot: '#C96A43',
            potTrim: '#A84F2D',
            potRough: 0.72,
            leafDeep: '#2D7A3C',
            leafBright: '#52AD47',
            lemon: '#F7D22E',
            glow: '#FFAE42',
            medallionBg: '#F6E7CE'
        },
        cobalt_amalfi: {
            pot: '#2F5FA8',
            potTrim: '#F2E5C6',
            potRough: 0.42,
            leafDeep: '#287240',
            leafBright: '#4AA84F',
            lemon: '#FBE03B',
            glow: '#FFBD4A',
            medallionBg: '#FFF7E4'
        },
        sage_ceramic: {
            pot: '#7E9E87',
            potTrim: '#D9CBB5',
            potRough: 0.48,
            leafDeep: '#2F7542',
            leafBright: '#5EB354',
            lemon: '#F5CD2F',
            glow: '#FFC266',
            medallionBg: '#F4EFE4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_sunny;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        saucerH: 0.056 * S,
        rSaucerBot: 0.195 * S,
        rSaucerTop: 0.258 * S,
        potBaseY: 0.030 * S,
        potH: 0.43 * S,
        rPotBot: 0.168 * S,
        rPotMid: 0.228 * S,
        rPotTop: 0.246 * S,
        rPotRim: 0.268 * S,
        soilTopY: 0.435 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.056 * S,
        canopySpread,
        rLemon: 0.044 * S,
        rBulb: 0.020 * S,
        hasBlossomsAndTag: hasBlossomsAndTag ? 1 : 0
    });

    const matPot = makeMat('mat_lemon_pot', 'primary_surface', {
        color: pal.pot,
        roughness: pal.potRough,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
    });
    const matPotTrim = makeMat('mat_lemon_pot_trim', 'secondary_trim', {
        color: pal.potTrim,
        roughness: Math.min(0.84, pal.potRough + 0.06),
        metalness: 0.05
    });
    const matSoil = makeMat('mat_lemon_soil', 'stone_mineral', {
        color: '#4B3728',
        roughness: 0.92,
        metalness: 0.02
    });
    const matPebble = makeMat('mat_lemon_pebble', 'stone_mineral', {
        color: '#B6ADA0',
        roughness: 0.86,
        metalness: 0.02
    });
    const matBark = makeMat('mat_lemon_bark', 'wood_natural', {
        color: '#7A583B',
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matStakeWood = makeMat('mat_lemon_stake_wood', 'wood_natural', {
        color: '#B88752',
        roughness: 0.72,
        metalness: 0.02
    });
    const matLeafDeep = makeMat('mat_lemon_leaf_deep', 'primary_surface', {
        color: pal.leafDeep,
        roughness: 0.46,
        metalness: 0.03
    });
    const matLeafBright = makeMat('mat_lemon_leaf_bright', 'primary_surface', {
        color: pal.leafBright,
        roughness: 0.40,
        metalness: 0.03
    });
    const matLemon = makeMat('mat_lemon_fruit', 'organic_skin', {
        color: pal.lemon,
        roughness: 0.28,
        metalness: 0.04,
        microKind: 'cork',
        normalScale: 0.35
    });
    const matLemonUnripe = makeMat('mat_lemon_unripe', 'organic_skin', {
        color: '#9ACC3E',
        roughness: 0.32,
        metalness: 0.04
    });
    const matBlossom = makeMat('mat_lemon_blossom', 'cloth_accent', {
        color: '#FFF9EC',
        roughness: 0.44,
        metalness: 0.02
    });
    const matBrass = makeMat('mat_lemon_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matWire = makeMat('mat_lemon_wire', 'metal_hardware', {
        color: '#3F453E',
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matFairyGlow = makeMat('mat_lemon_fairy_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const medallionMat = makeCanvasDecal('mat_lemon_pot_medallion', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = pal.medallionBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.potTrim;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = '#3D8C40';
        ctx2d.beginPath();
        ctx2d.ellipse(cx - w * 0.11, cy - h * 0.14, w * 0.12, h * 0.055, -0.55, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.ellipse(cx + w * 0.11, cy - h * 0.14, w * 0.11, h * 0.05, 0.55, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = '#F5CC27';
        ctx2d.beginPath();
        ctx2d.ellipse(cx, cy + h * 0.03, w * 0.17, h * 0.13, -0.18, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#C9981A';
        ctx2d.lineWidth = w * 0.018;
        ctx2d.stroke();

        ctx2d.fillStyle = '#FFF5B8';
        ctx2d.beginPath();
        ctx2d.ellipse(cx - w * 0.05, cy - h * 0.01, w * 0.045, h * 0.025, -0.35, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = '#5A3A22';
        ctx2d.font = `bold ${Math.round(w * 0.09)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CITRUS', cx, cy + h * 0.25, w * 0.55);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.06, clipCircle: true });

    const stakeDecalMat = makeCanvasDecal('mat_lemon_stake_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7EAD2';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#7A5430';
        ctx2d.lineWidth = w * 0.05;
        ctx2d.strokeRect(w * 0.05, h * 0.06, w * 0.90, h * 0.88);
        ctx2d.fillStyle = '#EAB81F';
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.24, h * 0.5, w * 0.11, h * 0.22, -0.2, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#4B321C';
        ctx2d.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LEMON', w * 0.62, h * 0.52, w * 0.56);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_sunny;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lemon_pot) {
            matByName.mat_lemon_pot.color.set(p.pot);
            setBasePbr(matByName.mat_lemon_pot, { roughness: p.potRough });
        }
        if (matByName.mat_lemon_pot_trim) {
            matByName.mat_lemon_pot_trim.color.set(p.potTrim);
            setBasePbr(matByName.mat_lemon_pot_trim, { roughness: Math.min(0.84, p.potRough + 0.06) });
        }
        if (matByName.mat_lemon_leaf_deep) matByName.mat_lemon_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_lemon_leaf_bright) matByName.mat_lemon_leaf_bright.color.set(p.leafBright);
        if (matByName.mat_lemon_fruit) matByName.mat_lemon_fruit.color.set(p.lemon);
        if (matByName.mat_lemon_fairy_glow) {
            matByName.mat_lemon_fairy_glow.color.set(g);
            setDayEmissive(matByName.mat_lemon_fairy_glow, g, 0.18);
            setNightEmissive(matByName.mat_lemon_fairy_glow, g, 1.55);
        }
    });

    const potParts = [];
    const latheSeg = lodSeg(24, 16);

    const saucerGeo = makeLatheProfile([
        [0, 0],
        [L.rSaucerBot, 0],
        [L.rSaucerTop, L.saucerH * 0.72],
        [L.rSaucerTop * 0.985, L.saucerH],
        [L.rSaucerTop * 0.91, L.saucerH],
        [L.rSaucerBot * 0.94, L.saucerH * 0.56],
        [0, L.saucerH * 0.56]
    ], latheSeg);
    const saucerMesh = markNamedPart(makeMesh('lemon_pot_saucer', saucerGeo, matPotTrim));
    animGroup.add(saucerMesh);
    potParts.push(saucerMesh);

    const potTopY = L.potBaseY + L.potH;
    const potGeo = makeLatheProfile([
        [0, L.potBaseY],
        [L.rPotBot, L.potBaseY],
        [L.rPotBot * 1.04, L.potBaseY + L.potH * 0.08],
        [L.rPotMid, L.potBaseY + L.potH * 0.48],
        [L.rPotTop, L.potBaseY + L.potH * 0.80],
        [L.rPotRim, L.potBaseY + L.potH * 0.84],
        [L.rPotRim * 1.01, L.potBaseY + L.potH * 0.96],
        [L.rPotRim * 0.96, potTopY],
        [L.rPotTop * 0.86, potTopY],
        [L.rPotTop * 0.84, potTopY - 0.065 * S],
        [0, potTopY - 0.065 * S]
    ], latheSeg);
    const potMesh = markNamedPart(makeMesh('lemon_pot_body', potGeo, matPot));
    animGroup.add(potMesh);
    potParts.push(potMesh);

    const bandY = L.potBaseY + L.potH * 0.58;
    const rBandInner = L.rPotMid * 0.96;
    const rBandOuter = L.rPotMid + 0.022 * S;
    const bandGeo = makeLatheProfile([
        [rBandInner, bandY - 0.024 * S],
        [rBandOuter, bandY - 0.018 * S],
        [rBandOuter + 0.004 * S, bandY],
        [rBandOuter, bandY + 0.018 * S],
        [rBandInner, bandY + 0.024 * S],
        [rBandInner, bandY - 0.024 * S]
    ], latheSeg);
    const potBand = makeMesh('lemon_pot_belly_band', bandGeo, matPotTrim);
    animGroup.add(potBand);
    potParts.push(potBand);

    for (const sgn of [-1, 1]) {
        const lugPts = [
            [sgn * (L.rPotTop * 0.88), L.potBaseY + L.potH * 0.72, 0],
            [sgn * (L.rPotRim + 0.032 * S), L.potBaseY + L.potH * 0.66, 0],
            [sgn * (L.rPotRim + 0.028 * S), L.potBaseY + L.potH * 0.52, 0],
            [sgn * (L.rPotMid * 0.90), L.potBaseY + L.potH * 0.46, 0]
        ];
        const lugMesh = makeMesh(
            `lemon_pot_lug_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube(lugPts, [0.022 * S, 0.026 * S, 0.025 * S, 0.022 * S], 10, 8),
            matPotTrim
        );
        animGroup.add(lugMesh);
        potParts.push(lugMesh);
    }

    const rPlaque = 0.068 * S;
    const plaqueGeo = makeLatheProfile([
        [0, 0],
        [rPlaque, 0],
        [rPlaque, 0.016 * S],
        [rPlaque * 0.92, 0.024 * S],
        [0, 0.024 * S]
    ], lodSeg(20, 14));
    const plaqueMesh = markNamedPart(makeMesh('lemon_pot_medallion_boss', plaqueGeo, matPotTrim));
    plaqueMesh.position.set(0, L.potBaseY + L.potH * 0.42, L.rPotMid - 0.006 * S);
    plaqueMesh.rotation.x = Math.PI * 0.5 - 0.11;
    animGroup.add(plaqueMesh);
    potParts.push(plaqueMesh);

    mountSurfaceDecal(
        'lemon_pot_medallion_decal',
        plaqueMesh,
        medallionMat,
        [rPlaque * 1.68, rPlaque * 1.68],
        { face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: plaqueMesh }
    );

    const soilGeo = makeSmoothBlob(L.rPotTop * 0.87, {
        wSeg: lodSeg(16, 12),
        hSeg: lodSeg(10, 8),
        amp: 0.06,
        scaleX: 1.0,
        scaleY: 0.34,
        scaleZ: 1.0,
        seed: seed + 7
    });
    const soilMesh = markNamedPart(makeMesh('lemon_soil_mound', soilGeo, matSoil));
    soilMesh.position.set(0, potTopY - 0.055 * S, 0);
    animGroup.add(soilMesh);

    const pebbleGeo = makeSmoothBlob(0.028 * S, {
        wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.95, seed: seed + 13
    });
    const pebbleCoords = [
        [-0.105, 0.075, 1.05], [0.095, -0.088, 0.92], [-0.065, -0.115, 0.85],
        [0.128, 0.042, 0.80], [-0.132, -0.025, 0.95], [0.025, 0.132, 0.88]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, pz, ps] = pebbleCoords[i];
        const peb = makeMesh(`lemon_soil_pebble_${i + 1}`, pebbleGeo, matPebble);
        peb.position.set(px * S, L.soilTopY - 0.012 * S, pz * S);
        peb.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
        peb.scale.setScalar(ps);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const mossGeo = makeSmoothBlob(0.045 * S, {
        wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15, seed: seed + 19
    });
    for (const [mi, mx, mz] of [[1, -0.085, 0.095], [2, 0.098, -0.065], [3, -0.038, -0.105]]) {
        const moss = makeMesh(`lemon_soil_moss_${mi}`, mossGeo, matLeafBright);
        moss.position.set(mx * S, L.soilTopY - 0.008 * S, mz * S);
        moss.rotation.y = rand() * Math.PI * 2;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    const canopyParts = [];

    const tree = makeBranchingTree('lemon_tree_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.075,
        seed: seed + 31
    });
    const trunkBaseY = L.soilTopY - 0.045 * S;
    tree.group.position.set(0, trunkBaseY, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);
    canopyParts.push(tree.group);

    for (let ri = 0; ri < 4; ri++) {
        const ang = ri * Math.PI * 0.5 + 0.42;
        const rootPts = [
            [Math.cos(ang) * 0.032 * S, trunkBaseY + 0.075 * S, Math.sin(ang) * 0.032 * S],
            [Math.cos(ang) * 0.088 * S, L.soilTopY + 0.012 * S, Math.sin(ang) * 0.088 * S],
            [Math.cos(ang) * 0.145 * S, L.soilTopY - 0.025 * S, Math.sin(ang) * 0.145 * S]
        ];
        const rootMesh = makeMesh(
            `lemon_surface_root_${ri + 1}`,
            makeTaperedTube(rootPts, [0.028 * S, 0.018 * S, 0.010 * S], 8, 7),
            matBark
        );
        animGroup.add(rootMesh);
    }

    const crownCenterX = tree.canopyCenter[0];
    const crownCenterY = trunkBaseY + tree.canopyCenter[1];
    const crownCenterZ = tree.canopyCenter[2];

    const puffSpecs = [
        { dx: 0.00, dy: 0.15, dz: 0.00, r: 0.255, sx: 1.18, sy: 0.88, sz: 1.15, bright: true },
        { dx: 0.21, dy: 0.02, dz: 0.12, r: 0.215, sx: 1.15, sy: 0.85, sz: 1.08, bright: false },
        { dx: -0.22, dy: 0.05, dz: 0.11, r: 0.220, sx: 1.12, sy: 0.86, sz: 1.12, bright: true },
        { dx: 0.15, dy: -0.02, dz: -0.19, r: 0.210, sx: 1.14, sy: 0.84, sz: 1.10, bright: false },
        { dx: -0.16, dy: 0.01, dz: -0.18, r: 0.205, sx: 1.16, sy: 0.86, sz: 1.06, bright: true },
        { dx: 0.01, dy: -0.04, dz: 0.21, r: 0.195, sx: 1.15, sy: 0.82, sz: 1.05, bright: false },
        { dx: 0.04, dy: 0.26, dz: -0.03, r: 0.175, sx: 1.10, sy: 0.84, sz: 1.08, bright: true }
    ];

    const puffCenters = [];
    for (let pi = 0; pi < puffSpecs.length; pi++) {
        const pf = puffSpecs[pi];
        const px = crownCenterX + pf.dx * S * canopySpread;
        const py = crownCenterY + pf.dy * S;
        const pz = crownCenterZ + pf.dz * S * canopySpread;
        const rPuff = pf.r * S * (0.85 + 0.15 * canopySpread);
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: lodSeg(14, 10),
            hSeg: lodSeg(10, 8),
            amp: 0.11,
            freq: 2.3,
            scaleX: pf.sx,
            scaleY: pf.sy,
            scaleZ: pf.sz,
            seed: seed + 50 + pi * 11
        });
        const puffMesh = makeMesh(
            `lemon_canopy_puff_${pi + 1}`,
            puffGeo,
            pf.bright ? matLeafBright : matLeafDeep
        );
        if (pi === 0) markNamedPart(puffMesh);
        puffMesh.position.set(px, py, pz);
        puffMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(puffMesh);
        canopyParts.push(puffMesh);
        puffCenters.push({ x: px, y: py, z: pz, r: rPuff, sx: pf.sx, sy: pf.sy, sz: pf.sz });
    }

    const leafPts = [
        [0, 0],
        [0.030 * S, 0.036 * S],
        [0.036 * S, 0.088 * S],
        [0.018 * S, 0.132 * S],
        [0, 0.152 * S],
        [-0.018 * S, 0.132 * S],
        [-0.036 * S, 0.088 * S],
        [-0.030 * S, 0.036 * S]
    ];
    const accentLeafGeo = makeBeveledExtrude(leafPts, 0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S });
    for (let li = 0; li < 10; li++) {
        const pf = puffCenters[li % puffCenters.length];
        const az = (li / 10) * Math.PI * 2 + 0.25;
        const el = -0.15 + (li % 3) * 0.35;
        const lx = pf.x + Math.cos(az) * Math.cos(el) * pf.r * pf.sx * 0.82;
        const ly = pf.y + Math.sin(el) * pf.r * pf.sy * 0.82;
        const lz = pf.z + Math.sin(az) * Math.cos(el) * pf.r * pf.sz * 0.82;
        const leaf = makeMesh(`lemon_accent_leaf_${li + 1}`, accentLeafGeo, li % 2 === 0 ? matLeafBright : matLeafDeep);
        leaf.position.set(lx, ly, lz);
        leaf.lookAt(lx + Math.cos(az), ly + 0.45, lz + Math.sin(az));
        animGroup.add(leaf);
    }
    accentLeafGeo.dispose();

    const rLem = L.rLemon;
    const lemonGeo = makeLatheProfile([
        [0, -rLem * 1.38],
        [rLem * 0.24, -rLem * 1.24],
        [rLem * 0.56, -rLem * 0.96],
        [rLem * 0.92, -rLem * 0.46],
        [rLem * 1.0, 0],
        [rLem * 0.90, rLem * 0.48],
        [rLem * 0.54, rLem * 0.96],
        [rLem * 0.22, rLem * 1.22],
        [0, rLem * 1.34]
    ], lodSeg(14, 10));

    const calyxGeo = makeLatheProfile([
        [0, 0],
        [rLem * 0.34, 0.004 * S],
        [rLem * 0.20, 0.018 * S],
        [rLem * 0.08, 0.036 * S],
        [0, 0.038 * S]
    ], 8);

    const lemonPlacements = [
        { puffIdx: 5, az: 1.35, el: -0.18, unripe: false, sc: 1.08 },
        { puffIdx: 1, az: 0.35, el: -0.12, unripe: false, sc: 1.02 },
        { puffIdx: 2, az: 2.55, el: -0.10, unripe: false, sc: 1.05 },
        { puffIdx: 0, az: 0.95, el: 0.48, unripe: false, sc: 0.98 },
        { puffIdx: 0, az: 2.25, el: 0.52, unripe: true, sc: 0.84 },
        { puffIdx: 3, az: -0.78, el: -0.08, unripe: false, sc: 1.04 },
        { puffIdx: 4, az: -2.35, el: -0.12, unripe: false, sc: 1.00 },
        { puffIdx: 6, az: -1.55, el: 0.45, unripe: false, sc: 0.94 },
        { puffIdx: 1, az: -0.25, el: 0.28, unripe: true, sc: 0.82 },
        { puffIdx: 2, az: 3.05, el: 0.25, unripe: false, sc: 0.96 },
        { puffIdx: 3, az: -1.42, el: 0.18, unripe: false, sc: 1.02 },
        { puffIdx: 5, az: 1.92, el: 0.16, unripe: false, sc: 0.95 }
    ];

    for (let fi = 0; fi < lemonPlacements.length; fi++) {
        const lp = lemonPlacements[fi];
        const pf = puffCenters[lp.puffIdx % puffCenters.length];
        const dx = Math.cos(lp.az) * Math.cos(lp.el);
        const dy = Math.sin(lp.el);
        const dz = Math.sin(lp.az) * Math.cos(lp.el);
        const fx = pf.x + dx * pf.r * pf.sx * 0.88;
        const fy = pf.y + dy * pf.r * pf.sy * 0.88;
        const fz = pf.z + dz * pf.r * pf.sz * 0.88;

        const fruit = makeMesh(
            `lemon_fruit_${fi + 1}`,
            lemonGeo,
            lp.unripe ? matLemonUnripe : matLemon
        );
        if (fi === 0) markNamedPart(fruit);
        fruit.position.set(fx, fy, fz);
        fruit.scale.setScalar(lp.sc);
        fruit.rotation.set(
            (rand() - 0.5) * 0.35 + dz * 0.25,
            rand() * Math.PI * 2,
            (rand() - 0.5) * 0.35 - dx * 0.25
        );
        animGroup.add(fruit);

        const calyx = makeMesh(`lemon_calyx_${fi + 1}`, calyxGeo, matLeafDeep);
        calyx.position.set(fx, fy + rLem * 1.18 * lp.sc, fz);
        calyx.scale.setScalar(lp.sc);
        animGroup.add(calyx);
    }

    const fallenLemon = makeMesh('lemon_fallen_soil_fruit', lemonGeo, matLemon);
    fallenLemon.position.set(-0.115 * S, L.soilTopY + rLem * 0.72, 0.055 * S);
    fallenLemon.rotation.set(Math.PI * 0.48, 0.55, 0.28);
    fallenLemon.scale.setScalar(0.92);
    animGroup.add(fallenLemon);
    lemonGeo.dispose();
    calyxGeo.dispose();

    const wirePts = [];
    const bulbPositions = [];
    for (let wi = 0; wi < 9; wi++) {
        const ang = (wi / 8) * Math.PI * 2 + 0.35;
        const pf = puffCenters[(wi % 5) + 1];
        const bx = crownCenterX + Math.cos(ang) * (0.29 * S * canopySpread);
        const by = crownCenterY + 0.04 * S + Math.sin(wi * 1.6) * 0.11 * S;
        const bz = crownCenterZ + Math.sin(ang) * (0.29 * S * canopySpread);
        wirePts.push([bx, by, bz]);
        if (wi < 8) {
            bulbPositions.push([
                bx + Math.cos(ang) * 0.012 * S,
                by - 0.016 * S,
                bz + Math.sin(ang) * 0.012 * S
            ]);
        }
        void pf;
    }
    const wireMesh = makeMesh(
        'lemon_fairy_light_wire',
        makeTaperedTube(wirePts, 0.005 * S, 24, 6, { closed: true }),
        matWire,
        false
    );
    animGroup.add(wireMesh);

    const bulbGeo = makeSmoothBlob(L.rBulb, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.25 });
    const bulbCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4));
    for (let bi = 0; bi < bulbPositions.length; bi++) {
        const [bx, by, bz] = bulbPositions[bi];
        const cap = makeMesh(`lemon_fairy_cap_${bi + 1}`, bulbCapGeo, matBrass, false);
        cap.position.set(bx, by + L.rBulb * 1.15, bz);
        const bulb = makeMesh(`lemon_fairy_bulb_${bi + 1}`, bulbGeo, matFairyGlow, false);
        if (bi === 0) markNamedPart(bulb);
        bulb.position.set(bx, by, bz);
        animGroup.add(cap, bulb);
    }
    bulbGeo.dispose();
    bulbCapGeo.dispose();

    if (hasBlossomsAndTag) {
        const petalGeo = makeSmoothBlob(0.016 * S, { wSeg: 6, hSeg: 5, amp: 0.05, scaleX: 0.72, scaleY: 0.42, scaleZ: 1.38 });
        const stamenGeo = makeSmoothBlob(0.011 * S, { wSeg: 6, hSeg: 5, amp: 0.05 });
        const blossomAnchors = [
            { puffIdx: 5, az: 1.65, el: 0.34 },
            { puffIdx: 1, az: 0.08, el: 0.14 },
            { puffIdx: 2, az: 2.82, el: 0.18 },
            { puffIdx: 0, az: 0.55, el: 0.68 },
            { puffIdx: 3, az: -0.95, el: 0.25 },
            { puffIdx: 4, az: -2.55, el: 0.28 },
            { puffIdx: 6, az: 1.15, el: 0.78 }
        ];
        for (let fi = 0; fi < blossomAnchors.length; fi++) {
            const ba = blossomAnchors[fi];
            const pf = puffCenters[ba.puffIdx % puffCenters.length];
            const nx = Math.cos(ba.az) * Math.cos(ba.el);
            const ny = Math.sin(ba.el);
            const nz = Math.sin(ba.az) * Math.cos(ba.el);
            const fx = pf.x + nx * pf.r * pf.sx * 0.90;
            const fy = pf.y + ny * pf.r * pf.sy * 0.90;
            const fz = pf.z + nz * pf.r * pf.sz * 0.90;

            const flowerGroup = new THREE.Group();
            flowerGroup.name = `lemon_blossom_${fi + 1}`;
            flowerGroup.position.set(fx, fy, fz);
            flowerGroup.lookAt(fx + nx, fy + ny, fz + nz);

            const center = makeMesh(`lemon_blossom_core_${fi + 1}`, stamenGeo, matLemon, false);
            center.position.set(0, 0, 0.008 * S);
            flowerGroup.add(center);

            for (let pk = 0; pk < 5; pk++) {
                const pang = (pk / 5) * Math.PI * 2;
                const petal = makeMesh(`lemon_blossom_petal_${fi + 1}_${pk + 1}`, petalGeo, matBlossom, false);
                petal.position.set(Math.cos(pang) * 0.017 * S, Math.sin(pang) * 0.017 * S, 0.004 * S);
                petal.rotation.set(Math.PI * 0.5, 0, pang - Math.PI * 0.5);
                flowerGroup.add(petal);
            }
            animGroup.add(flowerGroup);
        }
        petalGeo.dispose();
        stamenGeo.dispose();

        const stakeGroup = new THREE.Group();
        stakeGroup.name = 'lemon_plant_marker_stake';
        stakeGroup.position.set(0.115 * S, L.soilTopY - 0.032 * S, 0.105 * S);
        stakeGroup.rotation.set(-0.18, 0.42, -0.14);

        const stakePost = makeMesh(
            'lemon_marker_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.17 * S, 0.014 * S, 0.003 * S, 1, 2.5)),
            matStakeWood
        );
        stakePost.position.set(0, 0.085 * S, 0);
        stakeGroup.add(stakePost);

        const stakeBoard = markNamedPart(makeMesh(
            'lemon_marker_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.056 * S, 0.018 * S, 0.005 * S, 2, 2.4)),
            matStakeWood
        ));
        stakeBoard.position.set(0, 0.165 * S, 0.004 * S);
        stakeGroup.add(stakeBoard);

        const stakePin = makeMesh('lemon_marker_brass_pin', makeSmoothBlob(0.008 * S, { wSeg: 6, hSeg: 5, amp: 0.04 }), matBrass);
        stakePin.position.set(0, 0.196 * S, 0.004 * S);
        stakeGroup.add(stakePin);

        animGroup.add(stakeGroup);

        mountSurfaceDecal(
            'lemon_marker_label_decal',
            stakeBoard,
            stakeDecalMat,
            [0.098 * S, 0.044 * S],
            { face: '+z', surfaceOffset: 0.0045 * S, parent: stakeBoard }
        );
    }

    addSocket('front_entry', animGroup, [0, 0, L.rSaucerTop + 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [crownCenterX, crownCenterY + 0.44 * S, crownCenterZ], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('pot_rim_slot', animGroup, [-0.11 * S, L.soilTopY + 0.02 * S, 0.11 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(potParts, { name: 'col_lemon_pot', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(canopyParts, { name: 'col_lemon_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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