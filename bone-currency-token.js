// Asset: bone_currency_token | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi carved bone currency medallion seated in a riveted collector cradle with spirit-rune core,
// optional metal rim clasps & bone-bead leather cord, and optional companion coin stack.

export const meta = {
    id: 'bone_currency_token',
    name: 'Bone Currency Token',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_token'],
    sceneTags: ['bone', 'currency', 'token', 'coin', 'loot', 'pickup', 'tribal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tokenThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        hasRimClasps: { type: 'boolean', group: 'structure', default: true },
        hasCoinStack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Carved Ivory Token',
            values: { rarity: 'rare', accentColor: '', tokenThickness: 1.0, hasRimClasps: true, hasCoinStack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Pocket Token',
            values: { rarity: 'common', accentColor: '', tokenThickness: 0.75, hasRimClasps: false, hasCoinStack: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Chieftain Sovereign Hoard',
            values: { rarity: 'legendary', accentColor: '', tokenThickness: 1.35, hasRimClasps: true, hasCoinStack: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Soulbound Night Token',
            values: { rarity: 'rare', accentColor: '#00E5FF', tokenThickness: 1.15, hasRimClasps: true, hasCoinStack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unbound Relic Stack',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', tokenThickness: 1.20, hasRimClasps: false, hasCoinStack: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'tribal_bone_pouch', 'carved_ivory_die', 'relic_merchant_scales'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tokenThickness = clamp(options.tokenThickness, 0.75, 1.35, 1.0);
    const hasRimClasps = options.hasRimClasps !== undefined ? Boolean(options.hasRimClasps) : true;
    const hasCoinStack = options.hasCoinStack !== undefined ? Boolean(options.hasCoinStack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, tokenThickness, hasRimClasps, hasCoinStack, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { bone: '#EAE0CC', recess: '#B6A488', metal: '#5C646E', leather: '#6A462B', rune: '#38D9A9' },
        rare: { bone: '#E4D4B4', recess: '#9E8868', metal: '#C28E46', leather: '#5A3A22', rune: '#00E5FF' },
        legendary: { bone: '#DCC496', recess: '#8A6F4E', metal: '#E0AE48', leather: '#4B2A1E', rune: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const runeHex = resolveHex(accentColor, pal.rune);

    const rDisc = 0.165 * S;
    const halfCoreT = 0.018 * S * tokenThickness;
    const rimProud = 0.011 * S * tokenThickness;
    const cradleH = 0.056 * S;
    const L = strictLayout({
        S,
        tokenThickness,
        rDisc,
        rInnerRim: rDisc * 0.76,
        halfCoreT,
        rimProud,
        totalHalfT: halfCoreT + rimProud,
        cradleH,
        cradleW: rDisc * 1.46,
        cradleD: (halfCoreT + rimProud) * 2.55,
        discCenterY: cradleH * 0.62 + rDisc,
        boneShaftW: rDisc * 0.82,
        boneShaftH: rDisc * 0.22,
        boneThick: 0.018 * S * tokenThickness,
        rCondyle: rDisc * 0.145,
        rGem: 0.024 * S,
        rBail: 0.028 * S,
        rBead: 0.015 * S,
        rRivet: 0.007 * S,
        rMini: 0.068 * S,
        miniH: 0.022 * S * tokenThickness
    });

    const matBone = makeMat('mat_token_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.50, metalness: 0.02,
        aoMode: 'warm', microKind: 'horn_bone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBoneRecess = makeMat('mat_token_recess', 'secondary_trim', {
        color: pal.recess, roughness: 0.78, metalness: 0.02,
        aoMode: 'warm', microKind: 'horn_bone', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_token_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.03,
        aoMode: 'warm', microKind: 'leather'
    });
    const matMetal = makeMat('mat_token_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matRune = makeMat('mat_token_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.16,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.30,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matDecalBack = makeCanvasDecal('mat_token_back_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#5C4730';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#7A6245';
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.76, cy + Math.sin(a) * rad * 0.76);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
            ctx.stroke();
        }

        ctx.fillStyle = '#4E3B28';
        ctx.font = `bold ${Math.round(w * 0.22)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('X', cx, cy - h * 0.02, w * 0.50);

        ctx.fillStyle = '#6B5238';
        ctx.font = `bold ${Math.round(w * 0.085)}px sans-serif`;
        ctx.fillText('BONE MINT', cx, cy + h * 0.22, w * 0.58);
    }, { size: 512, clipCircle: true, transparent: true, roughness: 0.68, metalness: 0.04 });

    const matDecalPlaque = makeCanvasDecal('mat_token_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = h * 0.09;
        ctx.strokeRect(w * 0.04, h * 0.10, w * 0.92, h * 0.80);
        ctx.fillStyle = '#F2E4C8';
        ctx.font = `bold ${Math.round(h * 0.46)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('I · BONE', w * 0.5, h * 0.52, w * 0.80);
    }, { width: 512, height: 160, transparent: true, roughness: 0.55, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const rCol = rHex(applied.accentColor, p.rune);
        if (matByName.mat_token_bone) matByName.mat_token_bone.color.set(p.bone);
        if (matByName.mat_token_recess) matByName.mat_token_recess.color.set(p.recess);
        if (matByName.mat_token_metal) matByName.mat_token_metal.color.set(p.metal);
        if (matByName.mat_token_leather) matByName.mat_token_leather.color.set(p.leather);
        if (matByName.mat_token_rune) {
            matByName.mat_token_rune.color.set(rCol);
            setDayEmissive(matByName.mat_token_rune, rCol, 0.30);
            setNightEmissive(matByName.mat_token_rune, rCol, 1.45);
        }
    });

    // 1. Primary Hero Bone Disc (axis along Z via rotation.x = +PI/2)
    const discGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.halfCoreT],
        [L.rDisc * 0.90, -L.halfCoreT],
        [L.rDisc, -L.halfCoreT * 0.62],
        [L.rDisc, L.halfCoreT * 0.62],
        [L.rDisc * 0.90, L.halfCoreT],
        [0, L.halfCoreT]
    ], 24));
    const discMesh = markNamedPart(makeMesh('token_disc_body', discGeo, matBoneRecess));
    discMesh.position.set(0, L.discCenterY, 0);
    discMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(discMesh);
    discGeo.dispose();

    // Raised Carved Ivory Rim Rings (front +Z and back -Z)
    const buildRimRing = (name, zSign) => {
        const y0 = L.halfCoreT * 0.65;
        const y1 = L.totalHalfT;
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rInnerRim, y0],
            [L.rInnerRim + 0.008 * S, y1],
            [L.rDisc * 0.96, y1],
            [L.rDisc * 1.015, y0 + (y1 - y0) * 0.45],
            [L.rDisc * 0.96, y0],
            [L.rInnerRim, y0]
        ], 24));
        const ringMesh = markNamedPart(makeMesh(name, ringGeo, matBone));
        ringMesh.position.set(0, L.discCenterY, 0);
        ringMesh.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(ringMesh);
        ringGeo.dispose();
    };
    buildRimRing('token_rim_ring_front', 1);
    buildRimRing('token_rim_ring_back', -1);

    // 4 Perimeter Carved Bone Notches (clear of cradle jaws)
    const notchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, L.totalHalfT * 1.92, 0.006 * S, 2, 2.3));
    for (const [idx, deg] of [[1, 38], [2, 142], [3, 212], [4, 328]]) {
        const rad = (deg * Math.PI) / 180;
        const notch = makeMesh(`token_rim_notch_${idx}`, notchGeo, matBone);
        notch.position.set(Math.cos(rad) * (L.rDisc * 0.98), L.discCenterY + Math.sin(rad) * (L.rDisc * 0.98), 0);
        notch.rotation.z = rad + Math.PI * 0.5;
        animGroup.add(notch);
    }
    notchGeo.dispose();

    // 2. Sculpted 3D Carved Bone Relief Emblem on Front (+Z)
    const boneZ = L.halfCoreT + L.boneThick * 0.38;
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boneShaftW, L.boneShaftH, L.boneThick, 0.008 * S, 2, 2.4));
    const shaftMesh = markNamedPart(makeMesh('token_bone_shaft', shaftGeo, matBone));
    shaftMesh.position.set(0, L.discCenterY, boneZ);
    shaftMesh.rotation.z = 0.24;
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const cosTilt = Math.cos(0.24);
    const sinTilt = Math.sin(0.24);
    const condyleGeo = makeSmoothBlob(L.rCondyle, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.68, seed: 17 });
    const condyleOffsets = [
        ['fl_top', -L.boneShaftW * 0.48, L.boneShaftH * 0.42],
        ['fl_bot', -L.boneShaftW * 0.48, -L.boneShaftH * 0.42],
        ['fr_top', L.boneShaftW * 0.48, L.boneShaftH * 0.42],
        ['fr_bot', L.boneShaftW * 0.48, -L.boneShaftH * 0.42]
    ];
    for (const [tag, lx, ly] of condyleOffsets) {
        const wx = lx * cosTilt - ly * sinTilt;
        const wy = lx * sinTilt + ly * cosTilt;
        const knob = makeMesh(`token_bone_condyle_${tag}`, condyleGeo, matBone);
        knob.position.set(wx, L.discCenterY + wy, boneZ + 0.001 * S);
        animGroup.add(knob);
    }
    condyleGeo.dispose();

    // Central Energy Core Pivot & Faceted Rune Gem
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGem * 0.72, 0],
        [L.rGem * 1.24, 0],
        [L.rGem * 1.16, 0.012 * S],
        [L.rGem * 0.78, 0.012 * S],
        [L.rGem * 0.72, 0]
    ], 12));
    const bezelMesh = markNamedPart(makeMesh('token_core_bezel', bezelGeo, matMetal));
    bezelMesh.position.set(0, L.discCenterY, boneZ + L.boneThick * 0.36);
    bezelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.discCenterY, boneZ + L.boneThick * 0.62], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const gemRaw = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRaw.scale(1.0, 1.0, 0.58);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw), 0.14);
    const gemMesh = markNamedPart(makeMesh('token_core_gem', gemGeo, matRune, false));
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // Back-3/4 Unobstructed Circular Hallmark Decal + Rear Rim Bosses
    const backDecalDiam = L.rInnerRim * 1.74;
    mountSurfaceDecal('token_decal_back', discMesh, matDecalBack, [backDecalDiam, backDecalDiam], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const rearPipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.2));
    for (const [pi, deg] of [[1, 90], [2, 210], [3, 330]]) {
        const rad = (deg * Math.PI) / 180;
        const pip = makeMesh(`token_back_rim_pip_${pi}`, rearPipGeo, matMetal);
        pip.position.set(Math.cos(rad) * (L.rInnerRim + 0.018 * S), L.discCenterY + Math.sin(rad) * (L.rInnerRim + 0.018 * S), -(L.totalHalfT + 0.002 * S));
        pip.rotation.z = rad;
        animGroup.add(pip);
    }
    rearPipGeo.dispose();

    // 3. Grounded Collector Cradle Base (flat y = 0 contact)
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.010 * S, 2, 2.35, 0.90));
    const cradleMesh = markNamedPart(makeMesh('token_cradle_base', cradleGeo, matLeather));
    cradleMesh.position.set(0, L.cradleH * 0.5, 0);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const cradleFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW * 1.06, 0.014 * S, L.cradleD * 1.06, 0.005 * S, 2, 2.2));
    const cradleFoot = makeMesh('token_cradle_foot_trim', cradleFootGeo, matMetal);
    cradleFoot.position.set(0, 0.007 * S, 0);
    animGroup.add(cradleFoot);
    cradleFootGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.072 * S, L.totalHalfT * 2.32, 0.007 * S, 2, 2.3));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const jaw = makeMesh(`token_cradle_jaw_${side}`, jawGeo, matMetal);
        jaw.position.set(sgn * (L.rDisc * 0.62), L.cradleH + 0.016 * S, 0);
        jaw.rotation.z = sgn * 0.30;
        animGroup.add(jaw);
    }
    jawGeo.dispose();

    mountSurfaceDecal('token_cradle_plaque', cradleMesh, matDecalPlaque, [L.cradleW * 0.62, L.cradleH * 0.54], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 4. Optional Structure: Riveted Rim Clasps, Top Bail & Asymmetric Bone-Bead Leather Cord
    if (hasRimClasps) {
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, L.totalHalfT * 2.26, 0.006 * S, 2, 2.25));
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        for (const [ci, deg] of [[1, 0], [2, 90], [3, 180]]) {
            const rad = (deg * Math.PI) / 180;
            const cx = Math.cos(rad) * (L.rDisc * 0.94);
            const cy = L.discCenterY + Math.sin(rad) * (L.rDisc * 0.94);
            const clasp = markNamedPart(makeMesh(`token_rim_clasp_${ci}`, claspGeo, matMetal));
            clasp.position.set(cx, cy, 0);
            clasp.rotation.z = rad;
            animGroup.add(clasp);

            for (const [ri, zSgn] of [['f', 1], ['b', -1]]) {
                const riv = makeMesh(`token_clasp_rivet_${ci}_${ri}`, rivetGeo, matBone);
                riv.position.set(cx, cy, zSgn * (L.totalHalfT * 1.13));
                animGroup.add(riv);
            }
        }
        claspGeo.dispose();
        rivetGeo.dispose();

        const bailPts = [];
        for (let k = 0; k < 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            bailPts.push([
                Math.cos(a) * L.rBail,
                L.discCenterY + L.rDisc + 0.024 * S + Math.sin(a) * L.rBail,
                0
            ]);
        }
        const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, 16, 8, { closed: true });
        animGroup.add(markNamedPart(makeMesh('token_top_bail', bailGeo, matMetal)));
        bailGeo.dispose();

        const cordPts = [
            [-L.rBail * 0.85, L.discCenterY + L.rDisc + 0.022 * S, 0.004 * S],
            [-L.rDisc * 0.68, L.discCenterY + L.rDisc * 0.88, 0.016 * S],
            [-L.rDisc * 1.10, L.discCenterY + L.rDisc * 0.25, 0.014 * S],
            [-L.rDisc * 1.04, L.discCenterY - L.rDisc * 0.45, 0.006 * S],
            [-L.cradleW * 0.46, L.cradleH * 0.55, 0.0]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.007 * S, 18, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('token_leather_cord', cordGeo, matLeather)));
        cordGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S],
            [L.rBead * 0.76, -0.014 * S],
            [L.rBead, 0],
            [L.rBead * 0.76, 0.014 * S],
            [0, 0.014 * S]
        ], 12));
        for (const [bi, bx, by, bz, rz] of [
            [1, -L.rDisc * 1.07, L.discCenterY + L.rDisc * 0.05, 0.012 * S, -0.18],
            [2, -L.rDisc * 1.02, L.discCenterY - L.rDisc * 0.36, 0.008 * S, 0.22]
        ]) {
            const bead = makeMesh(`token_cord_bead_${bi}`, beadGeo, matBone);
            bead.position.set(bx, by, bz);
            bead.rotation.z = rz;
            animGroup.add(bead);
        }
        beadGeo.dispose();
    }

    // 5. Optional Structure: Grounded Companion Bone Token Stack (flat y = 0)
    if (hasCoinStack) {
        const stackX = L.cradleW * 0.5 + L.rMini * 0.74;
        const stackZ = L.cradleD * 0.20;
        const miniGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rMini * 0.92, 0],
            [L.rMini, L.miniH * 0.30],
            [L.rMini, L.miniH * 0.72],
            [L.rMini * 0.90, L.miniH],
            [0, L.miniH]
        ], 18));
        const miniRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rMini * 0.72, L.miniH * 0.85],
            [L.rMini * 0.78, L.miniH + 0.004 * S],
            [L.rMini * 0.94, L.miniH + 0.004 * S],
            [L.rMini * 0.96, L.miniH * 0.85],
            [L.rMini * 0.72, L.miniH * 0.85]
        ], 18));

        const botCoin = markNamedPart(makeMesh('stack_token_bottom', miniGeo, matBoneRecess));
        botCoin.position.set(stackX, 0, stackZ);
        animGroup.add(botCoin);

        const botRim = makeMesh('stack_token_bottom_rim', miniRimGeo, matBone);
        botRim.position.set(stackX, 0, stackZ);
        animGroup.add(botRim);

        const topX = stackX - 0.010 * S;
        const topZ = stackZ - 0.012 * S;
        const topY = L.miniH - 0.002 * S;
        const topCoin = markNamedPart(makeMesh('stack_token_top', miniGeo, matBoneRecess));
        topCoin.position.set(topX, topY, topZ);
        topCoin.rotation.y = (rand() - 0.5) * 0.5;
        animGroup.add(topCoin);

        const topRim = makeMesh('stack_token_top_rim', miniRimGeo, matBone);
        topRim.position.set(topX, topY, topZ);
        animGroup.add(topRim);

        const miniBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMini * 0.84, 0.008 * S, L.rMini * 0.24, 0.003 * S, 1, 2.2));
        const miniBar = makeMesh('stack_token_top_emblem', miniBarGeo, matBone);
        miniBar.position.set(topX, topY + L.miniH + 0.002 * S, topZ);
        miniBar.rotation.y = 0.42;
        animGroup.add(miniBar);

        miniGeo.dispose();
        miniRimGeo.dispose();
        miniBarGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.discCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bone_token_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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