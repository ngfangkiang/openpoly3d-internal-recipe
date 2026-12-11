// Asset: oversized_pretzel | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted Bavarian lye-glazed oversized pretzel with burst crumb scoring, kraft bakery sleeve, coarse salt crystals, oak paddle board, and dipping ramekin.
export const meta = {
    id: 'oversized_pretzel',
    name: 'Oversized Bavarian Pretzel',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['pretzel', 'bakery', 'food', 'snack', 'bavarian', 'oktoberfest', 'festival', 'pickup', 'vinyl_chibi'],
    region: ['europe', 'bavaria'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glazeStyle: { type: 'select', group: 'style', default: 'bavarian_lye', options: ['bavarian_lye', 'golden_butter', 'cinnamon_sugar', 'dark_pumpernickel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        doughPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasServingBoard: { type: 'boolean', group: 'structure', default: true },
        hasSaltAndSeeds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bavarian Lye Hero', values: { glazeStyle: 'bavarian_lye', accentColor: '', doughPlumpness: 1.0, hasServingBoard: true, hasSaltAndSeeds: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Handheld Butter Pretzel', values: { glazeStyle: 'golden_butter', accentColor: '', doughPlumpness: 0.85, hasServingBoard: false, hasSaltAndSeeds: true, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Jumbo Oktoberfest Platter', values: { glazeStyle: 'bavarian_lye', accentColor: '', doughPlumpness: 1.22, hasServingBoard: true, hasSaltAndSeeds: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Warm Night Market Glaze', values: { glazeStyle: 'cinnamon_sugar', accentColor: '#FF9E2C', doughPlumpness: 1.05, hasServingBoard: true, hasSaltAndSeeds: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Pumpernickel Knot', values: { glazeStyle: 'dark_pumpernickel', accentColor: '#D4A24C', doughPlumpness: 0.95, hasServingBoard: false, hasSaltAndSeeds: false, nightMode: false, scale: 1.08 } }
    },
    relatedAssets: ['bavarian_beer_stein', 'cinnamon_sugar_churros', 'artisan_sourdough_loaf', 'festival_mustard_pot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const glazeStyle = pick(options.glazeStyle, ['bavarian_lye', 'golden_butter', 'cinnamon_sugar', 'dark_pumpernickel'], 'bavarian_lye');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const doughPlumpness = clamp(options.doughPlumpness, 0.80, 1.25, 1.0);
    const hasServingBoard = options.hasServingBoard !== undefined ? Boolean(options.hasServingBoard) : true;
    const hasSaltAndSeeds = options.hasSaltAndSeeds !== undefined ? Boolean(options.hasSaltAndSeeds) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ glazeStyle, accentColor, doughPlumpness, hasServingBoard, hasSaltAndSeeds, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        bavarian_lye: { crust: '#8B4519', crustDark: '#682F0E', crumb: '#F7E5C4', salt: '#FAF7F0', dip: '#E8A825', sleeve: '#D9B684', seal: '#C93B4B', check: '#2F6FD6', glazeRough: 0.24 },
        golden_butter: { crust: '#C67B2C', crustDark: '#9A5A1A', crumb: '#FFF2D6', salt: '#FFFFFF', dip: '#F2C13E', sleeve: '#E2C496', seal: '#D4A24C', check: '#C93B4B', glazeRough: 0.20 },
        cinnamon_sugar: { crust: '#9E5324', crustDark: '#733814', crumb: '#F4DFC0', salt: '#EBD3A7', dip: '#FFF3DF', sleeve: '#D4AE7E', seal: '#B84A27', check: '#9C6B3F', glazeRough: 0.36 },
        dark_pumpernickel: { crust: '#4F2B1A', crustDark: '#361B0F', crumb: '#C99F72', salt: '#F4EFE6', dip: '#D99B26', sleeve: '#C4A276', seal: '#3B8C5A', check: '#5A3A22', glazeRough: 0.30 }
    };
    const pal = PALETTES[glazeStyle] || PALETTES.bavarian_lye;
    const dipHex = resolveHex(accentColor, pal.dip);
    const sealHex = resolveHex(accentColor, pal.seal);

    const L = strictLayout({
        S,
        plump: doughPlumpness,
        boardW: 0.62 * S,
        boardH: 0.026 * S,
        boardD: 0.44 * S,
        handleLen: 0.145 * S,
        handleW: 0.088 * S,
        pretzelOffX: hasServingBoard ? -0.045 * S : 0,
        pretzelOffZ: hasServingBoard ? -0.015 * S : 0,
        pretzelBaseY: hasServingBoard ? 0.031 * S : 0,
        spanX: 0.205 * S,
        spanZ: 0.165 * S,
        rBelly: 0.046 * S * doughPlumpness,
        rSide: 0.030 * S * doughPlumpness,
        rArm: 0.021 * S * doughPlumpness,
        rRamekin: 0.052 * S,
        ramekinH: 0.048 * S,
        ramekinX: 0.215 * S,
        ramekinZ: 0.125 * S,
        pickupY: (hasServingBoard ? 0.031 * S : 0) + 0.046 * S * doughPlumpness
    });

    const matCrust = makeMat('mat_pretzel_crust', 'organic_skin', {
        color: pal.crust, roughness: pal.glazeRough, metalness: 0.02,
        clearcoat: 0.34, clearcoatRoughness: 0.22, aoMode: 'warm'
    });
    const matCrustDark = makeMat('mat_pretzel_crust_dark', 'organic_skin', {
        color: pal.crustDark, roughness: Math.min(0.42, pal.glazeRough + 0.08), metalness: 0.02, aoMode: 'warm'
    });
    const matCrumb = makeMat('mat_pretzel_crumb', 'organic_skin', {
        color: pal.crumb, roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matSalt = makeMat('mat_pretzel_salt', 'stone_mineral', {
        color: pal.salt, roughness: 0.32, metalness: 0.04
    });
    const matButter = makeMat('mat_pretzel_butter', 'organic_skin', {
        color: '#FFE08A', roughness: 0.12, metalness: 0.02, clearcoat: 0.65, clearcoatRoughness: 0.10, aoMode: 'warm'
    });
    const matSleeve = makeMat('mat_bakery_sleeve', 'cloth_accent', {
        color: pal.sleeve, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matSeal = makeMat('mat_bakery_seal', 'emissive_core', {
        color: sealHex, roughness: 0.36, metalness: 0.06,
        emissive: sealHex, emissiveIntensity: nightMode ? 0.65 : 0.0,
        dayEmissive: sealHex, dayEmissiveIntensity: 0.0,
        nightEmissive: sealHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matWood = makeMat('mat_serving_board', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_board_strap', 'cloth_accent', {
        color: '#5A3A22', roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_ramekin_ceramic', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.20, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.14
    });
    const matCeramicRim = makeMat('mat_ramekin_rim', 'secondary_trim', {
        color: '#6E4726', roughness: 0.58, metalness: 0.02
    });
    const matDip = makeMat('mat_dip_sauce', 'emissive_core', {
        color: dipHex, roughness: 0.14, metalness: 0.02, clearcoat: 0.50, clearcoatRoughness: 0.12,
        emissive: dipHex, emissiveIntensity: nightMode ? 0.85 : 0.0,
        dayEmissive: dipHex, dayEmissiveIntensity: 0.0,
        nightEmissive: dipHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matChive = makeMat('mat_herb_chive', 'organic_skin', {
        color: '#3B8C5A', roughness: 0.54, metalness: 0.0, aoMode: 'warm'
    });

    const decalBakerySeal = makeCanvasDecal('decal_bakery_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.seal;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#6E4726';
        ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BREZEL', cx, cy - h * 0.06, w * 0.68);
        ctx.fillStyle = pal.seal;
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.fillText('FRESH', cx, cy + h * 0.16, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.0 });

    const decalCheckPaper = makeCanvasDecal('decal_bavarian_paper', (ctx, w, h) => {
        ctx.fillStyle = '#FFF8EC';
        ctx.fillRect(0, 0, w, h);
        const cells = 8;
        const step = w / cells;
        ctx.fillStyle = pal.check;
        ctx.globalAlpha = 0.28;
        for (let r = 0; r < cells; r++) {
            for (let c = 0; c < cells; c++) {
                if ((r + c) % 2 === 0) ctx.fillRect(c * step, r * step, step, step);
            }
        }
        ctx.globalAlpha = 1.0;
        ctx.strokeStyle = pal.check;
        ctx.lineWidth = w * 0.02;
        ctx.strokeRect(w * 0.04, h * 0.04, w * 0.92, h * 0.92);
    }, { size: 256, transparent: false, roughness: 0.82, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glazeStyle] || PALETTES.bavarian_lye;
        const dHex = rHex(applied.accentColor, p.dip);
        const sHex = rHex(applied.accentColor, p.seal);
        if (matByName.mat_pretzel_crust) {
            matByName.mat_pretzel_crust.color.set(p.crust);
            matByName.mat_pretzel_crust.roughness = p.glazeRough;
        }
        if (matByName.mat_pretzel_crust_dark) matByName.mat_pretzel_crust_dark.color.set(p.crustDark);
        if (matByName.mat_pretzel_crumb) matByName.mat_pretzel_crumb.color.set(p.crumb);
        if (matByName.mat_pretzel_salt) matByName.mat_pretzel_salt.color.set(p.salt);
        if (matByName.mat_bakery_sleeve) matByName.mat_bakery_sleeve.color.set(p.sleeve);
        if (matByName.mat_bakery_seal) {
            matByName.mat_bakery_seal.color.set(sHex);
            setDayEmissive(matByName.mat_bakery_seal, sHex, 0.0);
            setNightEmissive(matByName.mat_bakery_seal, sHex, 0.65);
        }
        if (matByName.mat_dip_sauce) {
            matByName.mat_dip_sauce.color.set(dHex);
            setDayEmissive(matByName.mat_dip_sauce, dHex, 0.0);
            setNightEmissive(matByName.mat_dip_sauce, dHex, 0.85);
        }
    });

    const pretzelGroup = makeGroup('pretzel_assembly');
    pretzelGroup.position.set(L.pretzelOffX, L.pretzelBaseY, L.pretzelOffZ);
    animGroup.add(pretzelGroup);

    const loopPts = [];
    const loopRadii = [];
    const loopSteps = 28;
    for (let i = 0; i <= loopSteps; i++) {
        const t = i / loopSteps;
        const ang = -Math.PI * 0.92 + t * Math.PI * 1.84;
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);
        const x = sinA * L.spanX * (0.94 + 0.08 * Math.max(0, cosA));
        const z = cosA * L.spanZ * (cosA > 0 ? 0.95 : 0.88);
        const bellyWeight = Math.pow(Math.max(0, cosA), 1.4);
        const r = L.rArm + (L.rBelly - L.rArm) * bellyWeight + (L.rSide - L.rArm) * (1 - Math.abs(cosA)) * 0.45;
        const y = r * 0.88;
        loopPts.push([x, y, z]);
        loopRadii.push(r);
    }
    const loopGeo = makeTaperedTube(loopPts, loopRadii, 32, 14, { capEnds: true });
    pretzelGroup.add(markNamedPart(makeMesh('pretzel_main_loop', loopGeo, matCrust)));
    loopGeo.dispose();

    const armLeftPts = [
        [-L.spanX * 0.28, L.rArm * 0.90, -L.spanZ * 0.84],
        [-L.spanX * 0.14, L.rArm * 1.05, -L.spanZ * 0.46],
        [-L.spanX * 0.02, L.rArm * 1.55, -L.spanZ * 0.10],
        [L.spanX * 0.10, L.rArm * 1.15, L.spanZ * 0.18],
        [L.spanX * 0.34, L.rArm * 1.55, L.spanZ * 0.44],
        [L.spanX * 0.64, L.rBelly * 1.32, L.spanZ * 0.56]
    ];
    const armLeftRadii = [L.rArm * 1.02, L.rArm * 0.96, L.rArm * 0.90, L.rArm * 0.88, L.rArm * 0.84, L.rArm * 0.72];
    const armLeftGeo = makeTaperedTube(armLeftPts, armLeftRadii, 20, 12, { capEnds: true });
    pretzelGroup.add(markNamedPart(makeMesh('pretzel_arm_left', armLeftGeo, matCrust)));
    armLeftGeo.dispose();

    const armRightPts = [
        [L.spanX * 0.28, L.rArm * 0.90, -L.spanZ * 0.84],
        [L.spanX * 0.14, L.rArm * 0.92, -L.spanZ * 0.46],
        [L.spanX * 0.02, L.rArm * 0.82, -L.spanZ * 0.10],
        [-L.spanX * 0.12, L.rArm * 1.48, L.spanZ * 0.18],
        [-L.spanX * 0.36, L.rArm * 1.52, L.spanZ * 0.44],
        [-L.spanX * 0.64, L.rBelly * 1.32, L.spanZ * 0.56]
    ];
    const armRightRadii = [L.rArm * 1.02, L.rArm * 0.96, L.rArm * 0.90, L.rArm * 0.88, L.rArm * 0.84, L.rArm * 0.72];
    const armRightGeo = makeTaperedTube(armRightPts, armRightRadii, 20, 12, { capEnds: true });
    pretzelGroup.add(markNamedPart(makeMesh('pretzel_arm_right', armRightGeo, matCrust)));
    armRightGeo.dispose();

    const knotGeo = makeSmoothBlob(L.rArm * 1.25, { wSeg: 12, hSeg: 10, amp: 0.08, freq: 2.2, scaleX: 1.35, scaleY: 0.88, scaleZ: 1.15, seed: 11 });
    const knotMesh = makeMesh('pretzel_twist_knot_collar', knotGeo, matCrustDark);
    knotMesh.position.set(0, L.rArm * 1.22, -L.spanZ * 0.08);
    pretzelGroup.add(markNamedPart(knotMesh));
    knotGeo.dispose();

    for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
        const tabGeo = makeSmoothBlob(L.rArm * 0.88, { wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.0, scaleX: 1.30, scaleY: 0.52, scaleZ: 1.05, seed: sgn > 0 ? 21 : 27 });
        const tabMesh = makeMesh(`pretzel_tail_tab_${tag}`, tabGeo, matCrustDark);
        tabMesh.position.set(sgn * L.spanX * 0.68, L.rBelly * 1.26, L.spanZ * 0.58);
        tabMesh.rotation.set(0.18, -sgn * 0.45, -sgn * 0.22);
        pretzelGroup.add(tabMesh);
        tabGeo.dispose();
    }

    const scorePts = [];
    const scoreRadii = [];
    for (let i = 0; i <= 8; i++) {
        const u = (i / 8) * 2 - 1;
        const ang = u * 0.42;
        const x = Math.sin(ang) * L.spanX * 0.98;
        const z = Math.cos(ang) * L.spanZ * 0.96 + L.rBelly * 0.34;
        const bulge = 1 - Math.abs(u) * 0.65;
        scorePts.push([x, L.rBelly * (1.28 + 0.14 * bulge), z]);
        scoreRadii.push(L.rBelly * (0.28 + 0.22 * bulge));
    }
    const scoreMainGeo = makeTaperedTube(scorePts, scoreRadii, 14, 10, { profile: 'ribbon', aspect: 0.48, normalHint: [0, 1, 0], capEnds: true });
    pretzelGroup.add(markNamedPart(makeMesh('pretzel_belly_score_main', scoreMainGeo, matCrumb)));
    scoreMainGeo.dispose();

    for (const [tag, sgn, seed] of [['l', -1, 31], ['r', 1, 37]]) {
        const puffGeo = makeSmoothBlob(L.rBelly * 0.34, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.5, scaleX: 1.55, scaleY: 0.48, scaleZ: 0.72, seed });
        const puffMesh = makeMesh(`pretzel_belly_score_${tag}`, puffGeo, matCrumb);
        puffMesh.position.set(sgn * L.spanX * 0.22, L.rBelly * 1.38, L.spanZ * 0.94 + L.rBelly * 0.24);
        puffMesh.rotation.set(0.28, -sgn * 0.24, -sgn * 0.12);
        pretzelGroup.add(puffMesh);
        puffGeo.dispose();
    }

    for (const [tag, dy, dz] of [['top', 0.24, -0.14], ['bot', -0.04, 0.34]]) {
        const lipPts = scorePts.map(([px, py, pz]) => [px, py + L.rBelly * dy, pz + L.rBelly * dz]);
        const lipGeo = makeTaperedTube(lipPts, L.rBelly * 0.14, 12, 8, { capEnds: true });
        pretzelGroup.add(makeMesh(`pretzel_crumb_lip_${tag}`, lipGeo, matCrustDark));
        lipGeo.dispose();
    }

    const blisterCoords = [
        [-L.spanX * 0.78, L.rSide * 1.42, L.spanZ * 0.22, 0.015, 41],
        [L.spanX * 0.80, L.rSide * 1.46, -L.spanZ * 0.08, 0.014, 43],
        [-L.spanX * 0.56, L.rArm * 1.48, -L.spanZ * 0.64, 0.013, 47],
        [L.spanX * 0.48, L.rArm * 1.45, -L.spanZ * 0.70, 0.013, 53]
    ];
    for (let i = 0; i < blisterCoords.length; i++) {
        const [bx, by, bz, br, bSeed] = blisterCoords[i];
        const bGeo = makeSmoothBlob(br * S * L.plump, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.4, scaleX: 1.3, scaleY: 0.58, scaleZ: 1.1, seed: bSeed });
        const bMesh = makeMesh(`pretzel_crust_blister_${i + 1}`, bGeo, matCrustDark);
        bMesh.position.set(bx, by, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
        pretzelGroup.add(bMesh);
        bGeo.dispose();
    }

    const sleeveGroup = makeGroup('pretzel_sleeve_group');
    sleeveGroup.position.set(-L.spanX * 0.76, L.rSide * 0.96, -L.spanZ * 0.24);
    sleeveGroup.rotation.set(0, 0.42, 0);
    pretzelGroup.add(sleeveGroup);

    const sleeveBodyGeo = makeRoundedBox(L.rSide * 2.42, L.rSide * 2.15, 0.082 * S, 0.012 * S, 2, 2.3);
    const sleeveBodyMesh = makeMesh('pretzel_paper_sleeve', sleeveBodyGeo, matSleeve);
    sleeveGroup.add(markNamedPart(sleeveBodyMesh));
    sleeveBodyGeo.dispose();

    const sleeveCuffGeo = makeRoundedBox(L.rSide * 2.54, L.rSide * 2.24, 0.018 * S, 0.006 * S, 1, 2.2);
    const sleeveCuffMesh = makeMesh('pretzel_sleeve_cuff', sleeveCuffGeo, matSleeve);
    sleeveCuffMesh.position.set(0, 0, 0.036 * S);
    sleeveGroup.add(sleeveCuffMesh);
    sleeveCuffGeo.dispose();

    const sealGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.005 * S], [0.020 * S, 0.008 * S], [0, 0.008 * S]
    ], 14);
    const sealMesh = makeMesh('pretzel_sleeve_seal', sealGeo, matSeal);
    sealMesh.position.set(0, L.rSide * 1.08, -0.004 * S);
    sleeveGroup.add(markNamedPart(sealMesh));
    sealGeo.dispose();

    mountSurfaceDecal('pretzel_sleeve_decal', sealMesh, decalBakerySeal, [0.036 * S, 0.036 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: sleeveGroup
    });

    if (hasSaltAndSeeds) {
        const saltPlacements = [
            [-0.14, 0.14], [-0.07, 0.16], [0.00, 0.165], [0.08, 0.155], [0.15, 0.125],
            [-0.19, 0.05], [0.19, 0.04], [0.17, -0.06], [0.10, -0.13], [-0.10, -0.13],
            [-0.02, -0.01], [0.05, 0.04], [-0.06, 0.05], [0.12, 0.09]
        ];
        for (let i = 0; i < saltPlacements.length; i++) {
            const [sx, sz] = saltPlacements[i];
            const distFront = Math.max(0, sz / 0.165);
            const yTop = L.rArm * 1.55 + (L.rBelly - L.rArm) * Math.pow(distFront, 1.3) * 1.55;
            const szCube = (0.0095 + rand() * 0.0045) * S;
            const rawSaltGeo = makeRoundedBox(szCube, szCube * 0.72, szCube * 0.90, szCube * 0.16, 1, 2.0);
            const saltGeo = bakeConvexEdgeHighlight(makeFaceted(rawSaltGeo));
            const saltMesh = makeMesh(`pretzel_salt_crystal_${i + 1}`, saltGeo, matSalt);
            saltMesh.position.set(sx * S, yTop, sz * S);
            saltMesh.rotation.set((rand() - 0.5) * 0.45, rand() * Math.PI, (rand() - 0.5) * 0.45);
            pretzelGroup.add(saltMesh);
            saltGeo.dispose();
        }

        const butterSpots = [
            [-0.04, 0.145, 0.015], [0.09, 0.135, 0.013],
            [0.16, -0.02, 0.012], [-0.14, -0.09, 0.012]
        ];
        for (let i = 0; i < butterSpots.length; i++) {
            const [bx, bz, br] = butterSpots[i];
            const distFront = Math.max(0, bz / 0.165);
            const yTop = L.rArm * 1.50 + (L.rBelly - L.rArm) * Math.pow(distFront, 1.3) * 1.52;
            const dropGeo = makeSmoothBlob(br * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.0, scaleX: 1.4, scaleY: 0.28, scaleZ: 1.1, seed: 61 + i });
            const dropMesh = makeMesh(`pretzel_butter_glaze_${i + 1}`, dropGeo, matButter);
            dropMesh.position.set(bx * S, yTop, bz * S);
            dropMesh.rotation.y = rand() * Math.PI;
            pretzelGroup.add(dropMesh);
            dropGeo.dispose();
        }
    }

    if (hasServingBoard) {
        const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.016 * S, 2, 2.35);
        const boardMesh = makeMesh('board_main_slab', boardGeo, matWood);
        boardMesh.position.set(0, L.boardH * 0.5, 0);
        animGroup.add(markNamedPart(boardMesh));
        boardGeo.dispose();

        const handleGeo = makeRoundedBox(L.handleLen, L.boardH * 0.86, L.handleW, 0.012 * S, 2, 2.3);
        const handleMesh = makeMesh('board_paddle_handle', handleGeo, matWood);
        handleMesh.position.set(-L.boardW * 0.5 - L.handleLen * 0.40, L.boardH * 0.48, -L.boardD * 0.18);
        animGroup.add(markNamedPart(handleMesh));
        handleGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.010 * S, 0], [0.020 * S, 0], [0.020 * S, L.boardH * 0.94], [0.010 * S, L.boardH * 0.94], [0.010 * S, 0]
        ], 14));
        const grommetMesh = makeMesh('board_handle_grommet', grommetGeo, matBrass);
        grommetMesh.position.set(-L.boardW * 0.5 - L.handleLen * 0.68, 0.002 * S, -L.boardD * 0.18);
        animGroup.add(grommetMesh);
        grommetGeo.dispose();

        const strapPts = [
            [-L.boardW * 0.5 - L.handleLen * 0.72, L.boardH * 0.50, -L.boardD * 0.18 - 0.010 * S],
            [-L.boardW * 0.5 - L.handleLen * 1.10, L.boardH * 0.44, -L.boardD * 0.18 - 0.022 * S],
            [-L.boardW * 0.5 - L.handleLen * 1.24, L.boardH * 0.36, -L.boardD * 0.18],
            [-L.boardW * 0.5 - L.handleLen * 1.10, L.boardH * 0.44, -L.boardD * 0.18 + 0.022 * S],
            [-L.boardW * 0.5 - L.handleLen * 0.72, L.boardH * 0.50, -L.boardD * 0.18 + 0.010 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.0055 * S, 14, 8, { profile: 'strap', capEnds: true });
        animGroup.add(makeMesh('board_leather_loop', strapGeo, matLeather));
        strapGeo.dispose();

        const paperGeo = makeSubdividedSheet(0.38 * S, 0.32 * S, 0.0025 * S, { segX: 6, segY: 6, pleatAmp: 0.0018 * S, pleatCount: 2, centered: true });
        const paperMesh = makeMesh('board_wax_paper', paperGeo, decalCheckPaper);
        paperMesh.rotation.set(-Math.PI * 0.5, 0.08, 0);
        paperMesh.position.set(L.pretzelOffX, L.boardH + 0.0038 * S, L.pretzelOffZ);
        animGroup.add(markNamedPart(paperMesh));
        paperGeo.dispose();

        const ramekinGroup = makeGroup('dip_ramekin_group');
        ramekinGroup.position.set(L.ramekinX, L.boardH - 0.002 * S, L.ramekinZ);
        animGroup.add(ramekinGroup);

        const ramGeo = makeLatheProfile([
            [0, 0], [L.rRamekin * 0.80, 0], [L.rRamekin * 0.96, L.ramekinH * 0.25],
            [L.rRamekin, L.ramekinH * 0.88], [L.rRamekin * 0.98, L.ramekinH],
            [L.rRamekin * 0.84, L.ramekinH], [L.rRamekin * 0.82, L.ramekinH * 0.72], [0, L.ramekinH * 0.72]
        ], 18);
        ramekinGroup.add(markNamedPart(makeMesh('dip_ramekin_body', ramGeo, matCeramic)));
        ramGeo.dispose();

        const rimGeo = makeLatheProfile([
            [L.rRamekin * 0.86, L.ramekinH * 0.92], [L.rRamekin * 1.03, L.ramekinH * 0.92],
            [L.rRamekin * 1.03, L.ramekinH * 1.04], [L.rRamekin * 0.86, L.ramekinH * 1.04]
        ], 18);
        ramekinGroup.add(makeMesh('dip_ramekin_rim', rimGeo, matCeramicRim));
        rimGeo.dispose();

        const dipGeo = makeLatheProfile([
            [0, L.ramekinH * 0.68], [L.rRamekin * 0.84, L.ramekinH * 0.68],
            [L.rRamekin * 0.83, L.ramekinH * 0.86], [L.rRamekin * 0.45, L.ramekinH * 0.94],
            [0, L.ramekinH * 0.99]
        ], 16);
        ramekinGroup.add(markNamedPart(makeMesh('dip_sauce_fill', dipGeo, matDip)));
        dipGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = i * 2.1 + 0.4;
            const rCh = L.rRamekin * (0.24 + i * 0.14);
            const chGeo = makeSmoothBlob(0.005 * S, { wSeg: 6, hSeg: 5, amp: 0.12, scaleX: 2.2, scaleY: 0.4, scaleZ: 0.8, seed: 71 + i });
            const chMesh = makeMesh(`dip_herb_garnish_${i + 1}`, chGeo, matChive);
            chMesh.position.set(Math.cos(ang) * rCh, L.ramekinH * 0.95, Math.sin(ang) * rCh);
            chMesh.rotation.y = ang + 0.5;
            ramekinGroup.add(chMesh);
            chGeo.dispose();
        }

        const spreaderGeo = makeRoundedBox(0.015 * S, 0.004 * S, 0.088 * S, 0.0018 * S, 1, 2.2);
        const spreaderMesh = makeMesh('dip_wood_spreader', spreaderGeo, matWood);
        spreaderMesh.position.set(L.rRamekin * 0.55, L.ramekinH * 1.02, -L.rRamekin * 0.45);
        spreaderMesh.rotation.set(0.32, -0.68, 0.18);
        ramekinGroup.add(spreaderMesh);
        spreaderGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [L.pretzelOffX, L.pickupY, L.pretzelOffZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pretzel_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}