// Asset: taco | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'taco',
    name: 'Crispy Street Taco',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['taco', 'food', 'street_food', 'culinary', 'pickup', 'consumable', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        fillingStyle: { type: 'select', group: 'style', default: 'carne_asada', options: ['carne_asada', 'al_pastor', 'veggie_supreme'] },
        sauceColor: { type: 'color', group: 'style', default: '' },
        stuffingHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasLimeAndPlatter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carne Asada Fiesta', values: { fillingStyle: 'carne_asada', sauceColor: '', stuffingHeight: 1.0, hasLimeAndPlatter: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Street Veggie Bite', values: { fillingStyle: 'veggie_supreme', sauceColor: '', stuffingHeight: 0.75, hasLimeAndPlatter: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Al Pastor Platter', values: { fillingStyle: 'al_pastor', sauceColor: '', stuffingHeight: 1.25, hasLimeAndPlatter: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Night Market Spicy', values: { fillingStyle: 'carne_asada', sauceColor: '#FF5722', stuffingHeight: 1.05, hasLimeAndPlatter: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Handheld Al Pastor', values: { fillingStyle: 'al_pastor', sauceColor: '#FF9E2C', stuffingHeight: 1.15, hasLimeAndPlatter: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['loaded_burrito', 'nachos_platter', 'guacamole_bowl', 'horchata_cup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const fillingStyle = pick(options.fillingStyle, ['carne_asada', 'al_pastor', 'veggie_supreme'], 'carne_asada');
    const sauceColor = typeof options.sauceColor === 'string' ? options.sauceColor.trim() : '';
    const stuffingHeight = clamp(options.stuffingHeight, 0.75, 1.25, 1.0);
    const hasLimeAndPlatter = options.hasLimeAndPlatter !== undefined ? Boolean(options.hasLimeAndPlatter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ fillingStyle, sauceColor, stuffingHeight, hasLimeAndPlatter, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        carne_asada: { meat: '#6E341C', crema: '#FFF6E5', salsa: '#D93829', trim: '#2F6FD6', shell: '#E6A94B' },
        al_pastor: { meat: '#B84321', crema: '#FFE9B8', salsa: '#E84A27', trim: '#C93B4B', shell: '#E09D3E' },
        veggie_supreme: { meat: '#5E4B3C', crema: '#F2F9E4', salsa: '#E05328', trim: '#3B8C5A', shell: '#EBC066' }
    };
    const pal = PALETTES[fillingStyle] || PALETTES.carne_asada;
    const cremaHex = resolveHex(sauceColor, pal.crema);
    const salsaGlowHex = resolveHex(sauceColor, '#FF6D2C');

    const L = strictLayout({
        S,
        baseY: hasLimeAndPlatter ? 0.017 * S : 0.0,
        shellLen: 0.40 * S,
        shellH: 0.175 * S,
        shellHalfW: 0.072 * S,
        shellThick: 0.013 * S,
        fillTopY: (hasLimeAndPlatter ? 0.017 * S : 0.0) + (0.145 + 0.036 * (stuffingHeight - 1.0)) * S,
        rPlate: 0.255 * S,
        plateH: 0.030 * S,
        rRamekin: 0.045 * S,
        ramekinH: 0.044 * S,
        rLime: 0.050 * S
    });

    const matShell = makeMat('mat_taco_shell', 'organic_skin', {
        color: pal.shell, roughness: 0.78, metalness: 0.0, aoMode: 'warm', microKind: 'cork'
    });
    const matChar = makeMat('mat_taco_char', 'organic_skin', {
        color: '#8C4B1F', roughness: 0.86, metalness: 0.0, aoMode: 'warm'
    });
    const matFilling = makeMat('mat_taco_filling', 'organic_skin', {
        color: pal.meat, roughness: 0.56, metalness: 0.02, aoMode: 'warm', microKind: 'leather'
    });
    const matLettuce = makeMat('mat_taco_lettuce', 'cloth_accent', {
        color: '#58B347', roughness: 0.46, metalness: 0.0, aoMode: 'warm'
    });
    const matTomato = makeMat('mat_taco_tomato', 'organic_skin', {
        color: '#D93829', roughness: 0.16, metalness: 0.04, aoMode: 'warm'
    });
    const matCheese = makeMat('mat_taco_cheese', 'organic_skin', {
        color: '#F5B727', roughness: 0.24, metalness: 0.02, aoMode: 'warm'
    });
    const matCrema = makeMat('mat_taco_crema', 'primary_surface', {
        color: cremaHex, roughness: 0.14, metalness: 0.04, aoMode: 'warm'
    });
    const matCilantro = makeMat('mat_taco_cilantro', 'cloth_accent', {
        color: '#2E7D32', roughness: 0.38, metalness: 0.0, aoMode: 'warm'
    });
    const matSalsaGlow = makeMat('mat_taco_salsa_glow', 'emissive_core', {
        color: pal.salsa, roughness: 0.14, metalness: 0.04,
        emissive: salsaGlowHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
        dayEmissive: salsaGlowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: salsaGlowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matPlatter = makeMat('mat_taco_platter', 'stone_mineral', {
        color: '#F2E4CE', roughness: 0.22, metalness: 0.04, aoMode: 'warm'
    });
    const matPlatterTrim = makeMat('mat_taco_platter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.24, metalness: 0.05
    });
    const matLiner = makeMat('mat_taco_liner', 'cloth_accent', {
        color: '#FAF2E1', roughness: 0.74, metalness: 0.0, microKind: 'cloth'
    });
    const matLimeRind = makeMat('mat_taco_lime_rind', 'organic_skin', {
        color: '#3E9E3A', roughness: 0.42, metalness: 0.0, aoMode: 'warm'
    });
    const matLimePulp = makeMat('mat_taco_lime_pulp', 'organic_skin', {
        color: '#A8E05F', roughness: 0.14, metalness: 0.04, aoMode: 'warm'
    });

    const matLinerDecal = makeCanvasDecal('mat_taco_liner_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cells = 12;
        const cw = w / cells;
        const ch = h / cells;
        for (let r = 0; r < cells; r++) {
            for (let c = 0; c < cells; c++) {
                if ((r + c) % 2 === 0) {
                    ctx.fillStyle = 'rgba(201, 59, 75, 0.36)';
                    ctx.fillRect(c * cw, r * ch, cw, ch);
                }
            }
        }
        ctx.strokeStyle = 'rgba(201, 59, 75, 0.65)';
        ctx.lineWidth = Math.max(4, w * 0.02);
        ctx.strokeRect(w * 0.03, h * 0.03, w * 0.94, h * 0.94);
    }, { width: 256, height: 256, roughness: 0.72, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.fillingStyle] || PALETTES.carne_asada;
        const cHex = rHex(applied.sauceColor, p.crema);
        const gHex = rHex(applied.sauceColor, '#FF6D2C');
        if (matByName.mat_taco_shell) matByName.mat_taco_shell.color.set(p.shell);
        if (matByName.mat_taco_filling) matByName.mat_taco_filling.color.set(p.meat);
        if (matByName.mat_taco_crema) matByName.mat_taco_crema.color.set(cHex);
        if (matByName.mat_taco_platter_trim) matByName.mat_taco_platter_trim.color.set(p.trim);
        if (matByName.mat_taco_salsa_glow) {
            matByName.mat_taco_salsa_glow.color.set(p.salsa);
            setDayEmissive(matByName.mat_taco_salsa_glow, gHex, 0.08);
            setNightEmissive(matByName.mat_taco_salsa_glow, gHex, 1.15);
        }
    });

    const makeUProfile = (hWall, halfW, thick) => {
        const wTop = halfW;
        const wMid = halfW * 0.92;
        const wBot = halfW * 0.56;
        const iwTop = Math.max(0.004 * S, wTop - thick);
        const iwMid = Math.max(0.004 * S, wMid - thick);
        const iwBot = Math.max(0.003 * S, wBot - thick * 0.85);
        return [
            [-wTop, hWall],
            [-wMid, hWall * 0.48],
            [-wBot, thick * 0.95],
            [0, 0],
            [wBot, thick * 0.95],
            [wMid, hWall * 0.48],
            [wTop, hWall],
            [iwTop, hWall + thick * 0.15],
            [iwMid, hWall * 0.48],
            [iwBot, thick * 1.45],
            [0, thick],
            [-iwBot, thick * 1.45],
            [-iwMid, hWall * 0.48],
            [-iwTop, hWall + thick * 0.15]
        ];
    };

    const shellStations = [];
    const shellPath = [];
    const stationCount = 10;
    for (let i = 0; i <= stationCount; i++) {
        const t = i / stationCount;
        const x = (t - 0.5) * L.shellLen;
        const arch = Math.sin(t * Math.PI);
        const hAtX = L.shellH * (0.34 + 0.66 * Math.pow(arch, 0.65));
        const wAtX = L.shellHalfW * (0.86 + 0.14 * arch);
        shellPath.push([x, L.baseY, 0]);
        shellStations.push({ t, profile: makeUProfile(hAtX, wAtX, L.shellThick), scaleX: 1, scaleY: 1 });
    }
    const shellGeo = bakeConvexEdgeHighlight(makeLoftSurface(shellPath, shellStations, {
        tubularSeg: 18, radialSeg: 14, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), 0.08);
    const shellMesh = markNamedPart(makeMesh('taco_shell_main', shellGeo, matShell));
    animGroup.add(shellMesh);
    shellGeo.dispose();

    const blisterGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.2, scaleX: 1.25, scaleY: 0.95, scaleZ: 0.35, seed: 11 });
    for (const [idx, bx, by, side] of [
        [1, -0.11, 0.065, 1], [2, -0.03, 0.105, 1], [3, 0.06, 0.075, 1], [4, 0.13, 0.055, 1],
        [5, -0.10, 0.075, -1], [6, -0.01, 0.115, -1], [7, 0.08, 0.085, -1], [8, 0.14, 0.050, -1]
    ]) {
        const b = makeMesh(`taco_char_blister_${idx}`, blisterGeo, matChar);
        const tPos = (bx * S) / L.shellLen + 0.5;
        const arch = Math.sin(Math.max(0.05, Math.min(0.95, tPos)) * Math.PI);
        const zWall = side * (L.shellHalfW * (0.86 + 0.14 * arch) - 0.004 * S);
        b.position.set(bx * S, L.baseY + by * S, zWall);
        b.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.35);
        animGroup.add(b);
    }
    blisterGeo.dispose();

    for (let i = 0; i < 7; i++) {
        const u = i / 6;
        const x = (u - 0.5) * (L.shellLen * 0.78);
        const arch = Math.sin((0.11 + u * 0.78) * Math.PI);
        const chunkR = (0.036 + 0.008 * arch) * S;
        const chunkGeo = makeSmoothBlob(chunkR, {
            wSeg: 10, hSeg: 8, amp: 0.22, freq: 2.4,
            scaleX: 1.25, scaleY: 0.95 * stuffingHeight, scaleZ: 1.10, seed: 20 + i * 7
        });
        const chunk = makeMesh(`taco_meat_chunk_${i + 1}`, chunkGeo, matFilling);
        chunk.position.set(x, L.baseY + (0.058 + 0.022 * arch * stuffingHeight) * S, (rand() - 0.5) * 0.018 * S);
        chunk.rotation.set((rand() - 0.5) * 0.25, (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.25);
        animGroup.add(i === 3 ? markNamedPart(chunk) : chunk);
        chunkGeo.dispose();
    }

    for (let i = 0; i < 8; i++) {
        const u = i / 7;
        const side = i % 2 === 0 ? 1 : -1;
        const x0 = (u - 0.5) * (L.shellLen * 0.76);
        const arch = Math.sin((0.12 + u * 0.76) * Math.PI);
        const yBase = L.baseY + (0.095 + 0.035 * arch * stuffingHeight) * S;
        const zOut = side * (L.shellHalfW * 0.72);
        const pts = [
            [x0 - 0.028 * S, yBase - 0.015 * S, side * 0.010 * S],
            [x0 - 0.008 * S, yBase + 0.014 * S, zOut * 0.85],
            [x0 + 0.014 * S, yBase + 0.022 * S, zOut * 1.05],
            [x0 + 0.032 * S, yBase + 0.004 * S, zOut * 0.72]
        ];
        const lGeo = makeTaperedTube(pts, [0.008 * S, 0.016 * S, 0.015 * S, 0.007 * S], 10, 6, {
            profile: 'ribbon', aspect: 2.3, normalHint: [0, 1, 0]
        });
        const leaf = makeMesh(`taco_lettuce_frill_${i + 1}`, lGeo, matLettuce);
        leaf.rotation.set((rand() - 0.5) * 0.10, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.10);
        animGroup.add(i === 0 ? markNamedPart(leaf) : leaf);
        lGeo.dispose();
    }

    for (let i = 0; i < 7; i++) {
        const u = i / 6;
        const x = (u - 0.5) * (L.shellLen * 0.72);
        const arch = Math.sin((0.14 + u * 0.72) * Math.PI);
        const yCrest = L.baseY + (0.115 + 0.042 * arch * stuffingHeight) * S;
        const zSpan = L.shellHalfW * 0.62;
        const sgn = i % 2 === 0 ? 1 : -1;
        const cPts = [
            [x - 0.022 * S, yCrest - 0.012 * S, -sgn * zSpan],
            [x, yCrest + 0.012 * S, 0],
            [x + 0.024 * S, yCrest - 0.010 * S, sgn * zSpan]
        ];
        const cGeo = makeTaperedTube(cPts, [0.005 * S, 0.007 * S, 0.005 * S], 8, 6, {
            profile: 'strap', aspect: 1.9, normalHint: [0, 1, 0]
        });
        const cheese = makeMesh(`taco_cheese_shred_${i + 1}`, cGeo, matCheese);
        animGroup.add(i === 3 ? markNamedPart(cheese) : cheese);
        cGeo.dispose();
    }

    const tomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.3), 0.06);
    for (let i = 0; i < 6; i++) {
        const u = (i + 0.5) / 6;
        const x = (u - 0.5) * (L.shellLen * 0.68);
        const arch = Math.sin((0.16 + u * 0.68) * Math.PI);
        const tom = makeMesh(`taco_tomato_cube_${i + 1}`, tomGeo, matTomato);
        tom.position.set(
            x + (rand() - 0.5) * 0.012 * S,
            L.baseY + (0.118 + 0.044 * arch * stuffingHeight) * S,
            ((i % 2 === 0 ? 1 : -1) * 0.022 + (rand() - 0.5) * 0.008) * S
        );
        tom.rotation.set((rand() - 0.5) * 0.55, (rand() - 0.5) * 0.75, (rand() - 0.5) * 0.55);
        animGroup.add(i === 2 ? markNamedPart(tom) : tom);
    }
    tomGeo.dispose();

    const drizzlePts = [];
    const drizzleSteps = 18;
    for (let i = 0; i <= drizzleSteps; i++) {
        const u = i / drizzleSteps;
        const x = (u - 0.5) * (L.shellLen * 0.68);
        const arch = Math.sin((0.16 + u * 0.68) * Math.PI);
        const y = L.baseY + (0.128 + 0.050 * arch * stuffingHeight) * S;
        const z = Math.sin(u * Math.PI * 5.0) * (L.shellHalfW * 0.44);
        drizzlePts.push([x, y, z]);
    }
    const drizzleGeo = makeTaperedTube(drizzlePts, 0.0068 * S, 28, 7, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('taco_crema_drizzle', drizzleGeo, matCrema)));
    drizzleGeo.dispose();

    const cilGeo = makeRoundedBox(0.022 * S, 0.004 * S, 0.016 * S, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const u = (i + 0.5) / 4;
        const x = (u - 0.5) * (L.shellLen * 0.56);
        const arch = Math.sin((0.22 + u * 0.56) * Math.PI);
        const leaf = makeMesh(`taco_cilantro_leaf_${i + 1}`, cilGeo, matCilantro);
        leaf.position.set(x, L.baseY + (0.136 + 0.052 * arch * stuffingHeight) * S, ((i % 2 === 0 ? -1 : 1) * 0.014) * S);
        leaf.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
        animGroup.add(leaf);
    }
    cilGeo.dispose();

    const rChili = 0.0075 * S;
    const chiliGeo = makeSmoothBlob(rChili, { wSeg: 8, hSeg: 6, amp: 0.15, freq: 2.0, scaleY: 0.72, seed: 77 });
    for (const [ci, cx, cz] of [[1, -0.075, 0.016], [2, 0.005, -0.014], [3, 0.082, 0.012]]) {
        const u = (cx * S) / L.shellLen + 0.5;
        const arch = Math.sin(u * Math.PI);
        const dot = makeMesh(`taco_chili_dot_${ci}`, chiliGeo, matSalsaGlow);
        dot.position.set(cx * S, L.baseY + (0.132 + 0.050 * arch * stuffingHeight) * S, cz * S);
        animGroup.add(dot);
    }
    chiliGeo.dispose();

    if (hasLimeAndPlatter) {
        const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPlate * 0.66, 0], [L.rPlate * 0.74, 0.008 * S],
            [L.rPlate, L.plateH], [L.rPlate * 0.96, L.plateH + 0.004 * S],
            [L.rPlate * 0.72, 0.016 * S], [0, 0.016 * S]
        ], 24, [1.18, 1.0, 0.92]), 0.08);
        animGroup.add(markNamedPart(makeMesh('taco_platter', plateGeo, matPlatter)));
        plateGeo.dispose();

        const rimGeo = makeLatheProfile([
            [L.rPlate * 0.94, L.plateH + 0.001 * S], [L.rPlate * 1.015, L.plateH + 0.001 * S],
            [L.rPlate * 1.015, L.plateH + 0.007 * S], [L.rPlate * 0.94, L.plateH + 0.007 * S]
        ], 24, [1.18, 1.0, 0.92]);
        animGroup.add(makeMesh('taco_platter_rim', rimGeo, matPlatterTrim));
        rimGeo.dispose();

        const linerGeo = makeRoundedBox(0.39 * S, 0.005 * S, 0.22 * S, 0.002 * S, 1, 2.4);
        const linerMesh = markNamedPart(makeMesh('taco_wax_liner', linerGeo, matLiner));
        linerMesh.position.set(-0.01 * S, 0.0165 * S, -0.015 * S);
        linerMesh.rotation.y = 0.07;
        animGroup.add(linerMesh);
        linerGeo.dispose();
        mountSurfaceDecal('taco_liner_decal', linerMesh, matLinerDecal, [0.36 * S, 0.19 * S], {
            face: '+y', surfaceOffset: 0.0045
        });

        const ramGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.015 * S], [L.rRamekin * 0.78, 0.015 * S], [L.rRamekin, 0.015 * S + L.ramekinH],
            [L.rRamekin * 0.84, 0.015 * S + L.ramekinH], [L.rRamekin * 0.72, 0.022 * S], [0, 0.022 * S]
        ], 16), 0.08);
        const ramMesh = markNamedPart(makeMesh('taco_salsa_ramekin', ramGeo, matPlatterTrim));
        ramMesh.position.set(0.155 * S, 0, 0.112 * S);
        animGroup.add(ramMesh);
        ramGeo.dispose();

        const salsaGeo = makeLatheProfile([
            [0, 0.022 * S], [L.rRamekin * 0.70, 0.022 * S],
            [L.rRamekin * 0.80, 0.015 * S + L.ramekinH - 0.005 * S],
            [0, 0.015 * S + L.ramekinH - 0.001 * S]
        ], 14);
        const salsaMesh = markNamedPart(makeMesh('taco_salsa_core', salsaGeo, matSalsaGlow));
        salsaMesh.position.set(0.155 * S, 0, 0.112 * S);
        animGroup.add(salsaMesh);
        salsaGeo.dispose();

        const rindPts = [];
        for (let k = 0; k <= 8; k++) {
            const a = Math.PI + (k / 8) * Math.PI;
            rindPts.push([Math.cos(a) * L.rLime, Math.sin(a) * L.rLime]);
        }
        const limeRindGeo = makeBeveledExtrude(rindPts, 0.032 * S, 0.005 * S, { cornerRadius: 0.004 * S });
        const limeRind = markNamedPart(makeMesh('taco_lime_rind', limeRindGeo, matLimeRind));
        limeRind.position.set(-0.145 * S, 0.016 * S + L.rLime * 0.82, 0.112 * S);
        limeRind.rotation.set(-0.22, 0.42, 0.18);
        animGroup.add(limeRind);
        limeRindGeo.dispose();

        const pulpPts = [];
        for (let k = 0; k <= 8; k++) {
            const a = Math.PI + (k / 8) * Math.PI;
            pulpPts.push([Math.cos(a) * (L.rLime * 0.84), Math.sin(a) * (L.rLime * 0.84) + 0.004 * S]);
        }
        const limePulpGeo = makeBeveledExtrude(pulpPts, 0.036 * S, 0.003 * S, { cornerRadius: 0.003 * S });
        const limePulp = makeMesh('taco_lime_pulp', limePulpGeo, matLimePulp);
        limePulp.position.copy(limeRind.position);
        limePulp.rotation.copy(limeRind.rotation);
        animGroup.add(limePulp);
        limePulpGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.baseY + L.shellH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_taco_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}