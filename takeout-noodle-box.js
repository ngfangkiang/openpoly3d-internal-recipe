// Asset: takeout_noodle_box | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center
// Tapered oyster-pail carton, 4 articulated flaps, curly noodles, toppings, bamboo chopsticks & bail handle.

export const meta = {
    id: 'takeout_noodle_box',
    name: 'Takeout Noodle Box',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['noodle', 'takeout', 'food', 'box', 'asian', 'chopsticks', 'pickup', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'jade_bistro', 'midnight_ramen', 'golden_curry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boxHeight: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        flapOpen: { type: 'number', group: 'proportion', default: 0.72, min: 0.15, max: 1.0, step: 0.05 },
        hasChopsticksAndHandle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Chinatown Takeout',
            values: { colorway: 'classic_red', accentColor: '', boxHeight: 0.26, flapOpen: 0.72, hasChopsticksAndHandle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Jade Snack Box',
            values: { colorway: 'jade_bistro', accentColor: '', boxHeight: 0.20, flapOpen: 0.25, hasChopsticksAndHandle: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Jumbo Curry Feast',
            values: { colorway: 'golden_curry', accentColor: '', boxHeight: 0.32, flapOpen: 0.90, hasChopsticksAndHandle: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Midnight Ramen Lantern',
            values: { colorway: 'midnight_ramen', accentColor: '#FF9E2C', boxHeight: 0.26, flapOpen: 0.78, hasChopsticksAndHandle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide-Open Bare Carton',
            values: { colorway: 'classic_red', accentColor: '#C93B4B', boxHeight: 0.28, flapOpen: 0.95, hasChopsticksAndHandle: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['steaming_ramen_bowl', 'bamboo_dim_sum_steamer', 'boba_milk_tea_cup', 'street_night_market_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red', 'jade_bistro', 'midnight_ramen', 'golden_curry'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boxHeight = clamp(options.boxHeight, 0.20, 0.34, 0.26);
    const flapOpen = clamp(options.flapOpen, 0.15, 1.0, 0.72);
    const hasChopsticksAndHandle = options.hasChopsticksAndHandle !== undefined ? Boolean(options.hasChopsticksAndHandle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, boxHeight, flapOpen, hasChopsticksAndHandle, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_red: { carton: '#FFF5E4', print: '#C93B4B', noodle: '#F2C56D', broth: '#6E3B1E', bamboo: '#D9B172', lacquer: '#B82E3A', glow: '#FF9E2C', label: 'NOODLE HOUSE' },
        jade_bistro: { carton: '#F4F7EE', print: '#2E7D5B', noodle: '#ECC774', broth: '#5C3A21', bamboo: '#CFA668', lacquer: '#246B4D', glow: '#5CE6A0', label: 'JADE BISTRO' },
        midnight_ramen: { carton: '#2A2F3A', print: '#E8534A', noodle: '#F4C96E', broth: '#4D2816', bamboo: '#C99E62', lacquer: '#D4A24C', glow: '#FF9E2C', label: 'NIGHT RAMEN' },
        golden_curry: { carton: '#FDF1D6', print: '#C4681C', noodle: '#E8A838', broth: '#7A4314', bamboo: '#D4A662', lacquer: '#9E3224', glow: '#FFB833', label: 'CURRY NOODLES' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red;
    const printHex = resolveHex(accentColor, pal.print);
    const glowHex = resolveHex(accentColor, pal.glow);

    const botW = 0.168 * S;
    const topW = 0.236 * S;
    const boxH = boxHeight * S;
    const halfSpread = (topW - botW) * 0.5;
    const tiltRad = Math.atan2(halfSpread, boxH);
    const wallLen = Math.hypot(halfSpread, boxH);
    const wallT = 0.010 * S;
    const grommetFrac = 0.78;
    const grommetY = boxH * grommetFrac;
    const grommetX = (botW * 0.5 + halfSpread * grommetFrac) + wallT * 0.42;
    const openRad = THREE.MathUtils.degToRad(-44 + flapOpen * 124);

    const L = strictLayout({
        S, botW, topW, boxH, halfSpread, tiltRad, wallLen, wallT,
        baseT: 0.014 * S,
        wallBevel: 0.0024 * S,
        flapLen: 0.098 * S,
        flapT: 0.007 * S,
        noodleBedY: boxH * (0.72 + 0.14 * flapOpen),
        grommetY,
        grommetX,
        openRad,
        rWire: 0.0042 * S,
        rGrommet: 0.0115 * S,
        rNoodle: 0.0075 * S,
        rNaruto: 0.032 * S,
        rScallion: 0.0105 * S,
        rLantern: 0.022 * S,
        handleArchH: boxH * 0.74
    });

    const matCarton = makeMat('mat_noodle_carton', 'primary_surface', {
        color: pal.carton, roughness: 0.84, metalness: 0.0,
        microKind: 'cloth_fold', normalScale: 0.25, aoMode: 'warm'
    });
    const matCartonTrim = makeMat('mat_noodle_trim', 'secondary_trim', {
        color: printHex, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
    });
    const matNoodle = makeMat('mat_egg_noodles', 'organic_skin', {
        color: pal.noodle, roughness: 0.36, metalness: 0.02, aoMode: 'warm'
    });
    const matBroth = makeMat('mat_soy_broth', 'organic_skin', {
        color: pal.broth, roughness: 0.10, metalness: 0.06, aoMode: 'warm'
    });
    const matChashu = makeMat('mat_chashu_glaze', 'organic_skin', {
        color: '#8C3E24', roughness: 0.16, metalness: 0.04, aoMode: 'warm'
    });
    const matEggWhite = makeMat('mat_egg_white', 'organic_skin', {
        color: '#FFF9EC', roughness: 0.26, metalness: 0.02, aoMode: 'warm'
    });
    const matEggYolk = makeMat('mat_egg_yolk', 'organic_skin', {
        color: '#F58A1F', roughness: 0.12, metalness: 0.04, aoMode: 'warm'
    });
    const matScallion = makeMat('mat_scallion_green', 'organic_skin', {
        color: '#4CA844', roughness: 0.42, metalness: 0.02, aoMode: 'warm'
    });
    const matChili = makeMat('mat_chili_drop', 'organic_skin', {
        color: '#D93829', roughness: 0.14, metalness: 0.04, aoMode: 'warm'
    });
    const matWire = makeMat('mat_wire_steel', 'metal_hardware', {
        color: '#C2CCD6', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_brass_eyelet', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBamboo = makeMat('mat_bamboo_sticks', 'wood_natural', {
        color: pal.bamboo, roughness: 0.68, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matLacquer = makeMat('mat_chopstick_lacquer', 'secondary_trim', {
        color: pal.lacquer, roughness: 0.22, metalness: 0.08
    });
    const matLanternGlow = makeMat('mat_lantern_charm', 'emissive_core', {
        color: glowHex, roughness: 0.28, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('mat_carton_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = printHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        ctx.lineWidth = 4;
        ctx.strokeRect(44, 44, w - 88, h - 88);

        ctx.fillStyle = printHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.44);
        ctx.quadraticCurveTo(w * 0.50, h * 0.26, w * 0.76, h * 0.44);
        ctx.lineTo(w * 0.70, h * 0.48);
        ctx.lineTo(w * 0.30, h * 0.48);
        ctx.closePath();
        ctx.fill();

        ctx.fillRect(w * 0.34, h * 0.48, w * 0.32, h * 0.14);
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.33);
        ctx.quadraticCurveTo(w * 0.50, h * 0.18, w * 0.70, h * 0.33);
        ctx.lineTo(w * 0.63, h * 0.36);
        ctx.lineTo(w * 0.37, h * 0.36);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.22, 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.50, h * 0.74, w - 120);

        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('HOT & FRESH', w * 0.50, h * 0.85, w - 140);
    }, {
        width: 512, height: 512, roughness: 0.78, metalness: 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: nightMode ? 0.32 : 0.0
    });

    const matDecalSide = makeCanvasDecal('mat_carton_side_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = printHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.29, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = printHex;
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ENJOY', w * 0.5, h * 0.44, w * 0.52);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('EST. 88', w * 0.5, h * 0.60, w * 0.48);
    }, { width: 256, height: 256, roughness: 0.80, metalness: 0.0 });

    const matDecalNaruto = makeCanvasDecal('mat_narutomaki_swirl', (ctx, w, h) => {
        ctx.fillStyle = '#FFF7EE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F2798F';
        ctx.lineWidth = 16;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i <= 54; i++) {
            const t = i / 54;
            const ang = t * Math.PI * 4.4;
            const rad = t * w * 0.34;
            const px = w * 0.5 + Math.cos(ang) * rad;
            const py = h * 0.5 + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.0, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red;
        const pr = rHex(applied.accentColor, p.print);
        const gl = rHex(applied.accentColor, p.glow);
        if (matByName.mat_noodle_carton) matByName.mat_noodle_carton.color.set(p.carton);
        if (matByName.mat_noodle_trim) matByName.mat_noodle_trim.color.set(pr);
        if (matByName.mat_egg_noodles) matByName.mat_egg_noodles.color.set(p.noodle);
        if (matByName.mat_soy_broth) matByName.mat_soy_broth.color.set(p.broth);
        if (matByName.mat_bamboo_sticks) matByName.mat_bamboo_sticks.color.set(p.bamboo);
        if (matByName.mat_chopstick_lacquer) matByName.mat_chopstick_lacquer.color.set(p.lacquer);
        if (matByName.mat_lantern_charm) {
            matByName.mat_lantern_charm.color.set(gl);
            setDayEmissive(matByName.mat_lantern_charm, gl, 0.10);
            setNightEmissive(matByName.mat_lantern_charm, gl, 1.45);
        }
        if (matByName.mat_carton_emblem) {
            setDayEmissive(matByName.mat_carton_emblem, '#000000', 0.0);
            setNightEmissive(matByName.mat_carton_emblem, gl, 0.32);
        }
    });

    // --- 1. Primary Tapered Hollow Carton (Base + 4 Tapered Walls + Corner Gussets + Rim) ---
    const baseGeo = makeRoundedBox(L.botW, L.baseT, L.botW, 0.006 * S, 2, 2.35);
    const baseMesh = markNamedPart(makeMesh('carton_base', baseGeo, matCarton));
    baseMesh.position.set(0, L.baseT * 0.5, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const wallHalfBot = L.botW * 0.49;
    const wallHalfTop = L.topW * 0.49;
    const wallPts = [
        [-wallHalfBot, -L.wallLen * 0.5],
        [wallHalfBot, -L.wallLen * 0.5],
        [wallHalfTop, L.wallLen * 0.5],
        [-wallHalfTop, L.wallLen * 0.5]
    ];
    const wallGeo = makeBeveledExtrude(wallPts, L.wallT, L.wallBevel, { axis: 'z', cornerRadius: 0.004 * S });
    const midOff = (L.botW + L.topW) * 0.25;

    const wallSpecs = [
        { name: 'carton_wall_front', pos: [0, L.boxH * 0.5, midOff], rotY: 0, face: '+z', decal: 'front' },
        { name: 'carton_wall_back', pos: [0, L.boxH * 0.5, -midOff], rotY: Math.PI, face: '-z', decal: 'front' },
        { name: 'carton_wall_left', pos: [midOff, L.boxH * 0.5, 0], rotY: Math.PI * 0.5, face: '+x', decal: 'side' },
        { name: 'carton_wall_right', pos: [-midOff, L.boxH * 0.5, 0], rotY: -Math.PI * 0.5, face: '-x', decal: 'side' }
    ];
    const wallMeshes = [];
    for (const ws of wallSpecs) {
        const wm = markNamedPart(makeMesh(ws.name, wallGeo, matCarton));
        wm.userData.aoOccluder = false;
        wm.position.set(ws.pos[0], ws.pos[1], ws.pos[2]);
        wm.rotation.order = 'YXZ';
        wm.rotation.set(L.tiltRad, ws.rotY, 0);
        animGroup.add(wm);
        wallMeshes.push({ mesh: wm, spec: ws });
    }
    wallGeo.dispose();

    for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const gussetPts = [
            [sx * L.botW * 0.49, L.baseT * 0.4, sz * L.botW * 0.49],
            [sx * (L.botW + L.topW) * 0.245, L.boxH * 0.5, sz * (L.botW + L.topW) * 0.245],
            [sx * L.topW * 0.49, L.boxH, sz * L.topW * 0.49]
        ];
        const gussetGeo = makeTaperedTube(gussetPts, L.wallT * 0.72, 6, 6);
        animGroup.add(makeMesh(`carton_corner_gusset_${ci}`, gussetGeo, matCarton));
        gussetGeo.dispose();
    }

    const rimHalf = L.topW * 0.5;
    const rimPts = [
        [-rimHalf, L.boxH, rimHalf],
        [rimHalf, L.boxH, rimHalf],
        [rimHalf, L.boxH, -rimHalf],
        [-rimHalf, L.boxH, -rimHalf]
    ];
    const rimGeo = makeTaperedTube(rimPts, L.wallT * 0.62, 16, 6, { closed: true });
    animGroup.add(makeMesh('carton_top_rim', rimGeo, matCartonTrim));
    rimGeo.dispose();

    // --- 2. Four Articulated Folding Flaps (Zeroed Rest Pose + makeOffsetGroup) ---
    const flapFBPts = [
        [-L.topW * 0.45, -0.004 * S],
        [L.topW * 0.45, -0.004 * S],
        [L.topW * 0.34, L.flapLen * 0.80],
        [L.topW * 0.14, L.flapLen],
        [-L.topW * 0.14, L.flapLen],
        [-L.topW * 0.34, L.flapLen * 0.80]
    ];
    const flapFBGeo = makeBeveledExtrude(flapFBPts, L.flapT, 0.0018 * S, { axis: 'z', cornerRadius: 0.006 * S });

    const flapLRPts = [
        [-L.topW * 0.44, -0.004 * S],
        [L.topW * 0.44, -0.004 * S],
        [L.topW * 0.32, L.flapLen * 0.88],
        [-L.topW * 0.32, L.flapLen * 0.88]
    ];
    const flapLRGeo = makeBeveledExtrude(flapLRPts, L.flapT, 0.0018 * S, { axis: 'x', cornerRadius: 0.006 * S });

    const flapFrontPivot = mountPivotAtLocal('flap_front_pivot', animGroup, [0, L.boxH, rimHalf], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 115] }
    });
    const flapFrontOff = makeOffsetGroup(flapFrontPivot, 'flap_front_offset', { rot: [L.openRad, 0, 0] });
    flapFrontOff.add(markNamedPart(makeMesh('carton_flap_front', flapFBGeo, matCarton)));

    const flapBackPivot = mountPivotAtLocal('flap_back_pivot', animGroup, [0, L.boxH, -rimHalf], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-115, 95] }
    });
    const flapBackOff = makeOffsetGroup(flapBackPivot, 'flap_back_offset', { rot: [-L.openRad, 0, 0] });
    flapBackOff.add(markNamedPart(makeMesh('carton_flap_back', flapFBGeo, matCarton)));

    const flapLPivot = mountPivotAtLocal('flap_l_pivot', animGroup, [rimHalf, L.boxH, 0], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-115, 95] }
    });
    const flapLOff = makeOffsetGroup(flapLPivot, 'flap_l_offset', { rot: [0, 0, -L.openRad * 0.96] });
    flapLOff.add(markNamedPart(makeMesh('carton_flap_left', flapLRGeo, matCarton)));

    const flapRPivot = mountPivotAtLocal('flap_r_pivot', animGroup, [-rimHalf, L.boxH, 0], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-95, 115] }
    });
    const flapROff = makeOffsetGroup(flapRPivot, 'flap_r_offset', { rot: [0, 0, L.openRad * 0.96] });
    flapROff.add(markNamedPart(makeMesh('carton_flap_right', flapLRGeo, matCarton)));

    flapFBGeo.dispose();
    flapLRGeo.dispose();

    // --- 3. Interior Broth Sheen, Noodle Mound & Sculpted Curly Strands ---
    const cavityInnerW = (L.botW + (L.topW - L.botW) * 0.68) - L.wallT * 2.1;
    const brothGeo = makeRoundedBox(cavityInnerW, 0.014 * S, cavityInnerW, 0.014 * S, 2, 2.2);
    const brothMesh = makeMesh('noodle_broth_pool', brothGeo, matBroth);
    brothMesh.position.set(0, L.noodleBedY - 0.022 * S, 0);
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const moundGeo = makeSmoothBlob(cavityInnerW * 0.47, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2, scaleX: 1.04, scaleY: 0.52, scaleZ: 1.04, seed: 41
    });
    const moundMesh = markNamedPart(makeMesh('noodle_mound_base', moundGeo, matNoodle));
    moundMesh.position.set(0, L.noodleBedY, 0);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const rMound = cavityInnerW * 0.42;
    for (let i = 0; i < 8; i++) {
        const a0 = (i / 8) * Math.PI * 2 + (rand() - 0.5) * 0.35;
        const a1 = a0 + 1.25 + (rand() - 0.5) * 0.3;
        const strandPts = [];
        for (let k = 0; k <= 7; k++) {
            const t = k / 7;
            const ang = a0 + (a1 - a0) * t;
            const rad = rMound * (0.28 + 0.66 * Math.sin(t * Math.PI) + 0.14 * Math.sin(t * Math.PI * 3));
            const archY = L.noodleBedY + (0.018 + 0.028 * Math.sin(t * Math.PI)) * S + 0.006 * S * Math.cos(t * Math.PI * 4);
            strandPts.push([Math.cos(ang) * rad, archY, Math.sin(ang) * rad]);
        }
        const strandGeo = makeTaperedTube(strandPts, [L.rNoodle * 0.8, L.rNoodle, L.rNoodle * 0.85], 12, 6);
        animGroup.add(makeMesh(`noodle_strand_${i + 1}`, strandGeo, matNoodle));
        strandGeo.dispose();
    }

    // --- 4. Hero Culinary Toppings (Narutomaki, Glazed Chashu, Ajitama Egg, Scallions, Chili) ---
    const narutoGeo = makeLatheProfile([
        [0, 0], [L.rNaruto, 0], [L.rNaruto * 1.04, 0.005 * S], [L.rNaruto, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const narutoSpecs = [
        { name: 'topping_narutomaki_1', pos: [-0.042 * S, L.noodleBedY + 0.036 * S, 0.032 * S], rot: [0.34, 0.25, 0.22] },
        { name: 'topping_narutomaki_2', pos: [0.048 * S, L.noodleBedY + 0.032 * S, -0.028 * S], rot: [-0.28, -0.40, -0.26] }
    ];
    const narutoMeshes = [];
    for (const ns of narutoSpecs) {
        const nm = markNamedPart(makeMesh(ns.name, narutoGeo, matEggWhite));
        nm.position.set(ns.pos[0], ns.pos[1], ns.pos[2]);
        nm.rotation.set(ns.rot[0], ns.rot[1], ns.rot[2]);
        animGroup.add(nm);
        narutoMeshes.push(nm);
    }
    narutoGeo.dispose();

    const chashuGeo = makeRoundedBox(0.062 * S, 0.014 * S, 0.046 * S, 0.006 * S, 2, 2.4);
    for (const [ci, cx, cy, cz, rx, ry, rz] of [
        [1, -0.036 * S, L.noodleBedY + 0.034 * S, -0.034 * S, -0.30, 0.45, 0.24],
        [2, 0.012 * S, L.noodleBedY + 0.038 * S, 0.046 * S, 0.36, -0.32, -0.18]
    ]) {
        const cm = markNamedPart(makeMesh(`topping_chashu_${ci}`, chashuGeo, matChashu));
        cm.position.set(cx, cy, cz);
        cm.rotation.set(rx, ry, rz);
        animGroup.add(cm);
    }
    chashuGeo.dispose();

    const eggWhiteGeo = makeSmoothBlob(0.032 * S, { wSeg: 12, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.25, seed: 11 });
    const eggWhite = markNamedPart(makeMesh('topping_egg_white', eggWhiteGeo, matEggWhite));
    eggWhite.position.set(0.034 * S, L.noodleBedY + 0.040 * S, 0.016 * S);
    eggWhite.rotation.set(0.18, -0.45, -0.22);
    animGroup.add(eggWhite);
    eggWhiteGeo.dispose();

    const eggYolkGeo = makeSmoothBlob(0.019 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.0, scaleY: 0.56, scaleZ: 1.0, seed: 12 });
    const eggYolk = makeMesh('topping_egg_yolk', eggYolkGeo, matEggYolk);
    eggYolk.position.set(0, 0.010 * S, 0.004 * S);
    eggWhite.add(eggYolk);
    eggYolkGeo.dispose();

    const scallionGeo = makeLatheProfile([
        [L.rScallion * 0.55, 0], [L.rScallion, 0], [L.rScallion, 0.006 * S], [L.rScallion * 0.55, 0.006 * S]
    ], 10);
    for (const [si, sx, sy, sz] of [
        [1, -0.010, 0.048, 0.006], [2, 0.018, 0.046, -0.018], [3, -0.048, 0.040, 0.002],
        [4, 0.004, 0.044, -0.044], [5, -0.016, 0.046, 0.036], [6, 0.042, 0.038, 0.042]
    ]) {
        const sc = makeMesh(`topping_scallion_${si}`, scallionGeo, matScallion);
        sc.position.set(sx * S, L.noodleBedY + sy * S, sz * S);
        sc.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI, (rand() - 0.5) * 0.6);
        animGroup.add(sc);
    }
    scallionGeo.dispose();

    const chiliGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [ki, kx, ky, kz] of [[1, -0.004, 0.050, 0.020], [2, 0.026, 0.046, -0.006], [3, -0.026, 0.044, -0.014]]) {
        const ch = makeMesh(`topping_chili_${ki}`, chiliGeo, matChili);
        ch.position.set(kx * S, L.noodleBedY + ky * S, kz * S);
        ch.scale.set(1.1, 0.65, 1.1);
        animGroup.add(ch);
    }
    chiliGeo.dispose();

    // --- 5. Optional Chopsticks, Wire Bail Handle, Brass Grommets & Mini Lantern Charm ---
    if (hasChopsticksAndHandle) {
        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S], [L.rGrommet * 0.72, -0.006 * S], [L.rGrommet, 0],
            [L.rGrommet, 0.008 * S], [L.rGrommet * 0.52, 0.009 * S], [0, 0.007 * S]
        ], 12));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const gm = makeMesh(`handle_grommet_${side}`, grommetGeo, matBrass);
            gm.position.set(sgn * L.grommetX, L.grommetY, 0);
            gm.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(gm);
        }
        grommetGeo.dispose();

        const handlePivot = mountPivotAtLocal('handle_pivot', animGroup, [0, L.grommetY, 0], {
            role: 'handle_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 110] }
        });
        const handleOff = makeOffsetGroup(handlePivot, 'handle_offset', { rot: [-0.18, 0, 0] });

        const wireW = L.grommetX + 0.024 * S;
        const wirePts = [
            [-L.grommetX + 0.004 * S, 0, 0],
            [-wireW, 0.006 * S, 0],
            [-wireW * 1.06, L.handleArchH * 0.52, 0],
            [-wireW * 0.68, L.handleArchH * 0.94, 0],
            [0, L.handleArchH, 0],
            [wireW * 0.68, L.handleArchH * 0.94, 0],
            [wireW * 1.06, L.handleArchH * 0.52, 0],
            [wireW, 0.006 * S, 0],
            [L.grommetX - 0.004 * S, 0, 0]
        ];
        const wireGeo = makeTaperedTube(wirePts, L.rWire, 24, 8);
        handleOff.add(markNamedPart(makeMesh('wire_bail_handle', wireGeo, matWire)));
        wireGeo.dispose();

        const lanternY = L.grommetY - 0.048 * S;
        const lanternX = -L.grommetX - 0.020 * S;
        const cordGeo = makeTaperedTube([[ -L.grommetX - 0.004 * S, L.grommetY, 0], [lanternX, lanternY + L.rLantern * 1.2, 0]], 0.0024 * S, 6, 6);
        animGroup.add(makeMesh('lantern_charm_cord', cordGeo, matBrass));
        cordGeo.dispose();

        const lanternGeo = makeLatheProfile([
            [0, -L.rLantern * 1.15], [L.rLantern * 0.55, -L.rLantern * 1.15],
            [L.rLantern * 1.05, -L.rLantern * 0.45], [L.rLantern * 1.08, 0],
            [L.rLantern * 1.05, L.rLantern * 0.45], [L.rLantern * 0.55, L.rLantern * 1.15],
            [0, L.rLantern * 1.15]
        ], 12);
        const lanternBody = markNamedPart(makeMesh('mini_lantern_charm', lanternGeo, matLanternGlow));
        lanternBody.position.set(lanternX, lanternY, 0);
        animGroup.add(lanternBody);
        lanternGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.62, 0], [L.rLantern * 0.62, 0.006 * S], [0, 0.006 * S]
        ], 10);
        for (const [ci, cy] of [['top', L.rLantern * 1.10], ['bot', -L.rLantern * 1.18]]) {
            const cap = makeMesh(`lantern_cap_${ci}`, capGeo, matBrass);
            cap.position.set(lanternX, lanternY + cy, 0);
            animGroup.add(cap);
        }
        capGeo.dispose();

        // Twin Bamboo Chopsticks tucked diagonally into the noodle mound
        const stickSpecs = [
            { idx: 1, p0: [-0.018 * S, L.noodleBedY - 0.020 * S, -0.016 * S], p1: [0.135 * S, L.boxH + 0.145 * S, 0.072 * S] },
            { idx: 2, p0: [-0.002 * S, L.noodleBedY - 0.020 * S, -0.028 * S], p1: [0.156 * S, L.boxH + 0.138 * S, 0.042 * S] }
        ];
        for (const st of stickSpecs) {
            const stickGeo = makeTaperedTube([st.p0, st.p1], [0.0032 * S, 0.0056 * S], 10, 6, { profile: 'rect', squareness: 0.7 });
            animGroup.add(markNamedPart(makeMesh(`bamboo_chopstick_${st.idx}`, stickGeo, matBamboo)));
            stickGeo.dispose();

            const b0 = [
                st.p0[0] + (st.p1[0] - st.p0[0]) * 0.76,
                st.p0[1] + (st.p1[1] - st.p0[1]) * 0.76,
                st.p0[2] + (st.p1[2] - st.p0[2]) * 0.76
            ];
            const b1 = [
                st.p0[0] + (st.p1[0] - st.p0[0]) * 0.94,
                st.p0[1] + (st.p1[1] - st.p0[1]) * 0.94,
                st.p0[2] + (st.p1[2] - st.p0[2]) * 0.94
            ];
            const bandGeo = makeTaperedTube([b0, b1], [0.0058 * S, 0.0063 * S], 6, 6, { profile: 'rect', squareness: 0.7 });
            animGroup.add(makeMesh(`chopstick_lacquer_band_${st.idx}`, bandGeo, matLacquer));
            bandGeo.dispose();
        }
    }

    // --- 6. Mount Surface Decals (Carton Front/Back/Side Graphics + Narutomaki Swirls) ---
    animGroup.updateMatrixWorld(true);
    for (const { mesh, spec } of wallMeshes) {
        const isMain = spec.decal === 'front';
        const dW = (isMain ? L.botW * 0.78 : L.botW * 0.54);
        const dH = (isMain ? L.boxH * 0.68 : L.botW * 0.54);
        mountSurfaceDecal(`${spec.name}_decal`, mesh, isMain ? matDecalFront : matDecalSide, [dW, dH], {
            face: spec.face,
            surfaceOffset: 0.004 * S,
            snapToGeometry: true,
            alignToNormal: true,
            parent: animGroup
        });
    }
    for (let i = 0; i < narutoMeshes.length; i++) {
        mountSurfaceDecal(`narutomaki_swirl_${i + 1}`, narutoMeshes[i], matDecalNaruto, [L.rNaruto * 1.72, L.rNaruto * 1.72], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0025 * S,
            snapToGeometry: true,
            alignToNormal: true,
            parent: narutoMeshes[i]
        });
    }

    // --- 7. Standard Sockets & Analytical Collider ---
    addSocket('pickup_center', animGroup, [0, L.boxH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', animGroup, [0, L.boxH, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_noodle_box_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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