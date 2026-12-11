// Asset: small_tin_herbal_balm | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi hinged apothecary herbal balm tin with scooped salve, circular botanical decal & bamboo spatula.

export const meta = {
    id: 'small_tin_herbal_balm',
    name: 'Small Tin Herbal Balm',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_salve', 'openable_lid'],
    sceneTags: ['herbal', 'balm', 'tin', 'salve', 'apothecary', 'healing', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        formula: { type: 'select', group: 'style', default: 'emerald_mint', options: ['emerald_mint', 'golden_ginger', 'crimson_tiger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        openAmount: { type: 'number', group: 'structure', default: 0.58, min: 0.0, max: 0.90, step: 0.05 },
        hasHerbGarnish: { type: 'boolean', group: 'structure', default: true },
        heightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.32, step: 0.06 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apothecary Mint Tin',
            values: { formula: 'emerald_mint', accentColor: '', openAmount: 0.58, hasHerbGarnish: true, heightRatio: 1.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sealed Pocket Tin',
            values: { formula: 'golden_ginger', accentColor: '', openAmount: 0.0, hasHerbGarnish: false, heightRatio: 0.78, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Apothecary Salve',
            values: { formula: 'crimson_tiger', accentColor: '', openAmount: 0.78, hasHerbGarnish: true, heightRatio: 1.30, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Night Salve',
            values: { formula: 'emerald_mint', accentColor: '#00E5FF', openAmount: 0.65, hasHerbGarnish: true, heightRatio: 1.06, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Open Amber Tin',
            values: { formula: 'golden_ginger', accentColor: '#FF9E2C', openAmount: 0.85, hasHerbGarnish: false, heightRatio: 0.94, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['apothecary_mortar_pestle', 'dried_herb_bundle', 'vintage_glass_tincture_dropper', 'woven_herbalist_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup, addSocket, addAutoCollider,
        inferPropVfxRoleProfile, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const formula = pick(options.formula, ['emerald_mint', 'golden_ginger', 'crimson_tiger'], 'emerald_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const openAmount = clamp(options.openAmount, 0.0, 0.90, 0.58);
    const hasHerbGarnish = options.hasHerbGarnish !== undefined ? Boolean(options.hasHerbGarnish) : true;
    const heightRatio = clamp(options.heightRatio, 0.78, 1.32, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ formula, accentColor, openAmount, hasHerbGarnish, heightRatio, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'uncommon'
    });

    const PALETTES = {
        emerald_mint: {
            enamel: '#2E6F40', brass: '#D4A24C', balm: '#74C67A', core: '#38E5A8',
            labelBg: '#F6EED9', labelInk: '#1E4A2D', labelRing: '#C6923A', title: 'HERBAL BALM', sub: 'MINT & CAMPHOR'
        },
        golden_ginger: {
            enamel: '#335C7D', brass: '#DFAD52', balm: '#E8B84B', core: '#FF9E2C',
            labelBg: '#FFF4DC', labelInk: '#5C3A16', labelRing: '#C98A2E', title: 'GINGER SALVE', sub: 'WARM BOTANICAL'
        },
        crimson_tiger: {
            enamel: '#A8323E', brass: '#E2B456', balm: '#D97B38', core: '#FF5A36',
            labelBg: '#FAF0DA', labelInk: '#781D26', labelRing: '#D4A24C', title: 'TIGER BALM', sub: 'SPICE & CLOVE'
        }
    };
    const pal = PALETTES[formula] || PALETTES.emerald_mint;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        rTin: 0.165 * S,
        tinH: 0.118 * S * heightRatio,
        lidH: 0.044 * S,
        rLid: 0.171 * S,
        rLabel: 0.114 * S,
        openRad: openAmount * (Math.PI * 0.56),
        hingeY: 0.118 * S * heightRatio * 0.94,
        hingeZ: -0.165 * S * 1.02
    });

    const matTinEnamel = makeMat('mat_tin_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.45,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matBrassTrim = makeMat('mat_tin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matInnerTin = makeMat('mat_tin_inner', 'secondary_trim', {
        color: '#C6CFD8', roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBalmWax = makeMat('mat_balm_wax', 'organic_skin', {
        color: pal.balm, roughness: 0.14, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.78, aoTop: 1.06
    });
    const matBalmCore = makeMat('mat_balm_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.06,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matHerbLeaf = makeMat('mat_herb_leaf', 'organic_skin', {
        color: '#3B8C5A', roughness: 0.46, metalness: 0.02, aoMode: 'warm'
    });
    const matWoodSpatula = makeMat('mat_bamboo_spatula', 'wood_natural', {
        color: '#B6854E', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matHempCord = makeMat('mat_hemp_cord', 'cloth_accent', {
        color: '#C8B084', roughness: 0.88, metalness: 0.0, microKind: 'cloth'
    });

    const matLidDecal = makeCanvasDecal('mat_lid_label_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
        ctx.fillStyle = pal.labelBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.labelRing;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.91, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.labelInk;
        ctx.lineWidth = w * 0.010;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();

        // Botanical leaf emblem in center
        ctx.save();
        ctx.translate(cx, cy - h * 0.02);
        ctx.fillStyle = pal.labelInk;
        for (const sgn of [-1, 1]) {
            ctx.save();
            ctx.rotate(sgn * 0.52);
            ctx.beginPath();
            ctx.ellipse(sgn * w * 0.06, -h * 0.05, w * 0.042, h * 0.088, sgn * 0.25, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.beginPath();
        ctx.ellipse(0, -h * 0.09, w * 0.036, h * 0.095, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.labelRing;
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.03);
        ctx.lineTo(0, -h * 0.13);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = pal.labelInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(w * 0.088)}px Georgia, serif`;
        ctx.fillText(pal.title, cx, cy + h * 0.16, w * 0.68);
        ctx.font = `bold ${Math.round(w * 0.048)}px sans-serif`;
        ctx.fillStyle = pal.labelRing;
        ctx.fillText(pal.sub, cx, cy + h * 0.26, w * 0.60);
        ctx.fillStyle = pal.labelInk;
        ctx.font = `bold ${Math.round(w * 0.044)}px Georgia, serif`;
        ctx.fillText('APOTHECARY • 25G', cx, cy - h * 0.28, w * 0.56);
    }, { size: 512, roughness: 0.44, metalness: 0.04, clipCircle: true });

    const matInnerSeal = makeCanvasDecal('mat_lid_inner_seal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#E8DFC8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.labelRing;
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.labelInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(w * 0.085)}px Georgia, serif`;
        ctx.fillText('PURE HERBS', cx, cy - h * 0.07, w * 0.64);
        ctx.font = `${Math.round(w * 0.056)}px sans-serif`;
        ctx.fillText('SOOTHING SALVE', cx, cy + h * 0.09, w * 0.62);
    }, { size: 256, roughness: 0.58, metalness: 0.02, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.formula] || PALETTES.emerald_mint;
        const glow = rHex(applied.accentColor, p.core);
        if (matByName.mat_tin_enamel) matByName.mat_tin_enamel.color.set(p.enamel);
        if (matByName.mat_tin_brass) matByName.mat_tin_brass.color.set(p.brass);
        if (matByName.mat_balm_wax) matByName.mat_balm_wax.color.set(p.balm);
        if (matByName.mat_balm_core) {
            matByName.mat_balm_core.color.set(glow);
            setDayEmissive(matByName.mat_balm_core, glow, 0.18);
            setNightEmissive(matByName.mat_balm_core, glow, 1.35);
        }
    });

    // ---- 1. Primary Tin Base (Watertight Hollow Cup) ----
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTin * 0.86, 0],
        [L.rTin * 0.95, 0.008 * S],
        [L.rTin, 0.020 * S],
        [L.rTin * 1.016, L.tinH * 0.48],
        [L.rTin * 0.995, L.tinH * 0.82],
        [L.rTin * 0.942, L.tinH * 0.84],
        [L.rTin * 0.942, L.tinH],
        [L.rTin * 0.885, L.tinH],
        [L.rTin * 0.885, L.tinH * 0.22],
        [0, L.tinH * 0.22]
    ], 24));
    const tinBaseMesh = markNamedPart(makeMesh('tin_base_shell', baseGeo, matTinEnamel));
    animGroup.add(tinBaseMesh);
    baseGeo.dispose();

    const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTin * 0.92, 0.005 * S],
        [L.rTin * 1.028, 0.008 * S],
        [L.rTin * 1.032, 0.020 * S],
        [L.rTin * 0.995, 0.026 * S],
        [L.rTin * 0.92, 0.022 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('tin_base_foot_ring', footRingGeo, matBrassTrim)));
    footRingGeo.dispose();

    const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTin * 0.985, L.tinH * 0.74],
        [L.rTin * 1.030, L.tinH * 0.76],
        [L.rTin * 1.030, L.tinH * 0.84],
        [L.rTin * 0.948, L.tinH * 0.85],
        [L.rTin * 0.948, L.tinH * 0.78]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('tin_upper_collar', upperCollarGeo, matBrassTrim)));
    upperCollarGeo.dispose();

    const innerLinerGeo = makeLatheProfile([
        [L.rTin * 0.858, L.tinH * 0.24],
        [L.rTin * 0.876, L.tinH * 0.24],
        [L.rTin * 0.876, L.tinH * 0.97],
        [L.rTin * 0.858, L.tinH * 0.97]
    ], 20);
    animGroup.add(makeMesh('tin_inner_liner', innerLinerGeo, matInnerTin));
    innerLinerGeo.dispose();

    // ---- 2. Sculpted Herbal Balm Wax & Localized Core ----
    const balmTopEdge = L.tinH * 0.84;
    const balmDipY = L.tinH * 0.74;
    const balmGeo = makeLatheProfile([
        [0, L.tinH * 0.24],
        [L.rTin * 0.848, L.tinH * 0.24],
        [L.rTin * 0.848, balmTopEdge * 0.95],
        [L.rTin * 0.76, balmTopEdge * 1.02],
        [L.rTin * 0.42, balmDipY + (balmTopEdge - balmDipY) * 0.35],
        [0, balmDipY]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('tin_balm_wax', balmGeo, matBalmWax)));
    balmGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, balmDipY + 0.004 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y']
    });
    const swirlPts = [];
    for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const ang = t * Math.PI * 2.6;
        const r = (0.006 + t * 0.042) * S;
        swirlPts.push([Math.cos(ang) * r, t * 0.006 * S, Math.sin(ang) * r]);
    }
    const swirlGeo = makeTaperedTube(swirlPts, [0.007 * S, 0.004 * S, 0.002 * S], 16, 6, { profile: 'round' });
    corePivot.add(markNamedPart(makeMesh('tin_balm_essence_core', swirlGeo, matBalmCore, false)));
    swirlGeo.dispose();

    const fleckGeo = makeRoundedBox(0.012 * S, 0.004 * S, 0.008 * S, 0.0018 * S, 1, 2.2);
    for (const [fi, angDeg, rFrac] of [[1, 25, 0.56], [2, 112, 0.62], [3, 198, 0.50], [4, 275, 0.66], [5, 332, 0.44]]) {
        const rad = (angDeg * Math.PI) / 180;
        const rPos = L.rTin * rFrac;
        const fMesh = makeMesh(`tin_herb_fleck_${fi}`, fleckGeo, matHerbLeaf, false);
        fMesh.position.set(Math.cos(rad) * rPos, balmDipY + (balmTopEdge - balmDipY) * (rFrac * 0.85), Math.sin(rad) * rPos);
        fMesh.rotation.set((rand() - 0.5) * 0.25, rad + rand(), (rand() - 0.5) * 0.25);
        animGroup.add(fMesh);
    }
    fleckGeo.dispose();

    // ---- 3. Front Brass Clasp & Rear 3-Knuckle Hinge ----
    const claspPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    const claspPlate = markNamedPart(makeMesh('tin_front_clasp_plate', claspPlateGeo, matBrassTrim));
    claspPlate.position.set(0, L.tinH * 0.66, L.rTin * 1.015);
    animGroup.add(claspPlate);
    claspPlateGeo.dispose();

    const claspStudGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const claspStud = makeMesh('tin_front_clasp_stud', claspStudGeo, matBrassTrim);
    claspStud.position.set(0, L.tinH * 0.68, L.rTin * 1.028);
    animGroup.add(claspStud);
    claspStudGeo.dispose();

    const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.034 * S, 0.018 * S, 0.004 * S, 2, 2.3));
    const hingeBase = markNamedPart(makeMesh('tin_hinge_base_plate', hingeBaseGeo, matBrassTrim));
    hingeBase.position.set(0, L.hingeY - 0.018 * S, L.hingeZ + 0.008 * S);
    animGroup.add(hingeBase);
    hingeBaseGeo.dispose();

    const knuckleGeo = makeLatheProfile([
        [0, -0.011 * S], [0.012 * S, -0.011 * S], [0.012 * S, 0.011 * S], [0, 0.011 * S]
    ], 10);
    for (const [ki, kx] of [[1, -0.030], [2, 0], [3, 0.030]]) {
        const kn = makeMesh(`tin_hinge_knuckle_${ki}`, knuckleGeo, matBrassTrim);
        kn.position.set(kx * S, L.hingeY, L.hingeZ);
        kn.rotation.z = Math.PI * 0.5;
        animGroup.add(kn);
    }
    knuckleGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.094 * S, 8);
    const pinMesh = makeMesh('tin_hinge_pin', pinGeo, matInnerTin);
    pinMesh.position.set(0, L.hingeY, L.hingeZ);
    pinMesh.rotation.z = Math.PI * 0.5;
    animGroup.add(pinMesh);
    pinGeo.dispose();

    // ---- 4. Articulated Hinged Lid Assembly (Zeroed Rest Pose) ----
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-L.openRad, 0, 0] });
    const lidCenterZ = -L.hingeZ;

    const lidShellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.lidH * 0.56],
        [L.rTin * 0.948, L.lidH * 0.56],
        [L.rTin * 0.948, 0],
        [L.rLid, 0],
        [L.rLid * 1.008, L.lidH * 0.58],
        [L.rLid * 0.955, L.lidH * 0.88],
        [L.rLid * 0.82, L.lidH],
        [0, L.lidH]
    ], 24));
    const lidShell = markNamedPart(makeMesh('tin_lid_shell', lidShellGeo, matTinEnamel));
    lidShell.position.set(0, 0, lidCenterZ);
    lidOffset.add(lidShell);
    lidShellGeo.dispose();

    const lidRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rLid * 0.985, -0.002 * S],
        [L.rLid * 1.032, 0.002 * S],
        [L.rLid * 1.032, L.lidH * 0.34],
        [L.rLid * 0.992, L.lidH * 0.38],
        [L.rLid * 0.985, 0.004 * S]
    ], 24));
    const lidRim = markNamedPart(makeMesh('tin_lid_brass_rim', lidRimGeo, matBrassTrim));
    lidRim.position.set(0, 0, lidCenterZ);
    lidOffset.add(lidRim);
    lidRimGeo.dispose();

    const gripBeadGeo = makeRoundedBox(0.009 * S, L.lidH * 0.42, 0.009 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        if (Math.abs(Math.sin(ang) + 1) < 0.08) continue;
        const bead = makeMesh(`tin_lid_grip_${i + 1}`, gripBeadGeo, matBrassTrim);
        bead.position.set(Math.cos(ang) * L.rLid * 1.024, L.lidH * 0.48, lidCenterZ + Math.sin(ang) * L.rLid * 1.024);
        bead.rotation.y = -ang;
        lidOffset.add(bead);
    }
    gripBeadGeo.dispose();

    const topBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rLabel * 1.01, L.lidH - 0.002 * S],
        [L.rLabel * 1.13, L.lidH - 0.002 * S],
        [L.rLabel * 1.11, L.lidH + 0.008 * S],
        [L.rLabel * 1.02, L.lidH + 0.008 * S]
    ], 24));
    const topBezel = markNamedPart(makeMesh('tin_lid_top_bezel', topBezelGeo, matBrassTrim));
    topBezel.position.set(0, 0, lidCenterZ);
    lidOffset.add(topBezel);
    topBezelGeo.dispose();

    mountSurfaceDecal('tin_lid_label_decal', lidShell, matLidDecal, [L.rLabel * 1.96, L.rLabel * 1.96], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: lidOffset
    });

    const lidInnerGeo = makeLatheProfile([
        [0, L.lidH * 0.48], [L.rTin * 0.86, L.lidH * 0.48],
        [L.rTin * 0.86, L.lidH * 0.55], [0, L.lidH * 0.55]
    ], 20);
    const lidInnerMesh = makeMesh('tin_lid_inner_liner', lidInnerGeo, matInnerTin);
    lidInnerMesh.position.set(0, 0, lidCenterZ);
    lidOffset.add(lidInnerMesh);
    lidInnerGeo.dispose();

    mountSurfaceDecal('tin_lid_inner_seal_decal', lidInnerMesh, matInnerSeal, [L.rLabel * 1.64, L.rLabel * 1.64], {
        face: '-y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: lidOffset
    });

    const thumbLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.012 * S, 0.022 * S, 0.004 * S, 2, 2.4));
    const thumbLip = markNamedPart(makeMesh('tin_lid_thumb_lip', thumbLipGeo, matBrassTrim));
    thumbLip.position.set(0, 0.006 * S, lidCenterZ + L.rLid * 1.03);
    lidOffset.add(thumbLip);
    thumbLipGeo.dispose();

    const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.2));
    const hingeStrap = makeMesh('tin_lid_hinge_strap', hingeStrapGeo, matBrassTrim);
    hingeStrap.position.set(0, 0.012 * S, 0.010 * S);
    lidOffset.add(hingeStrap);
    hingeStrapGeo.dispose();

    // ---- 5. Optional Structure: Hemp Cord Wrap, Bamboo Spatula & Herbal Mint Sprig ----
    if (hasHerbGarnish) {
        for (const [ci, cyFrac, rAdd] of [[1, 0.40, 0.010], [2, 0.51, 0.011]]) {
            const cordPts = [];
            const rCord = L.rTin * 1.016 + rAdd * S;
            for (let k = 0; k < 20; k++) {
                const a = (k / 20) * Math.PI * 2;
                cordPts.push([Math.cos(a) * rCord, L.tinH * cyFrac + Math.sin(a * 2) * 0.002 * S, Math.sin(a) * rCord]);
            }
            const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, 24, 6, { closed: true, profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`tin_hemp_cord_${ci}`, cordGeo, matHempCord)));
            cordGeo.dispose();
        }

        const knotGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.020 * S, 0.008 * S, 2, 2.5);
        const knotMesh = makeMesh('tin_cord_knot', knotGeo, matHempCord);
        knotMesh.position.set(L.rTin * 1.055, L.tinH * 0.46, 0.042 * S);
        knotMesh.rotation.set(0.2, 0.35, -0.15);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        // Side brass clip & carved bamboo applicator spatula
        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.026 * S, 0.005 * S, 2, 2.4));
        const clipMesh = markNamedPart(makeMesh('tin_spatula_clip', clipGeo, matBrassTrim));
        clipMesh.position.set(-L.rTin * 1.04, L.tinH * 0.48, 0.018 * S);
        animGroup.add(clipMesh);
        clipGeo.dispose();

        const spatPts = [
            [-0.007 * S, -0.052 * S], [0.007 * S, -0.052 * S],
            [0.010 * S, 0.018 * S], [0.018 * S, 0.042 * S],
            [0.014 * S, 0.068 * S], [0, 0.076 * S],
            [-0.014 * S, 0.068 * S], [-0.018 * S, 0.042 * S],
            [-0.010 * S, 0.018 * S]
        ];
        const spatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spatPts, 0.008 * S, 0.0025 * S, { cornerRadius: 0.003 * S }));
        const spatMesh = markNamedPart(makeMesh('tin_bamboo_spatula', spatGeo, matWoodSpatula));
        spatMesh.position.set(-L.rTin * 1.11, L.tinH * 0.56, 0.018 * S);
        spatMesh.rotation.set(0.18, Math.PI * 0.5, 0.22);
        animGroup.add(spatMesh);
        spatGeo.dispose();

        // Sculpted fresh herbal mint sprig tucked into the +X twine knot
        const stemGeo = makeTaperedTube([
            [L.rTin * 1.045, L.tinH * 0.42, 0.042 * S],
            [L.rTin * 1.085, L.tinH * 0.56, 0.064 * S],
            [L.rTin * 1.115, L.tinH * 0.72, 0.088 * S]
        ], [0.004 * S, 0.0032 * S, 0.0022 * S], 8, 6);
        animGroup.add(makeMesh('tin_herb_stem', stemGeo, matHerbLeaf));
        stemGeo.dispose();

        const leafGeo = makeCurvedPatch(0.036 * S, 0.058 * S, 0.004 * S, 0.85, 0.55, { segX: 5, segY: 6, oval: 0.92 });
        for (const [li, lx, ly, lz, rx, ry, rz, sc] of [
            [1, 1.105, 0.62, 0.072, -0.42, 1.15, -0.35, 1.0],
            [2, 1.088, 0.74, 0.095, -0.22, 0.65, -0.58, 0.88],
            [3, 1.125, 0.50, 0.048, -0.55, 1.55, -0.18, 0.82]
        ]) {
            const leaf = markNamedPart(makeMesh(`tin_herb_leaf_${li}`, leafGeo, matHerbLeaf));
            leaf.position.set(L.rTin * lx, L.tinH * ly, lz * S);
            leaf.rotation.set(rx + (rand() - 0.5) * 0.08, ry, rz + (rand() - 0.5) * 0.08);
            leaf.scale.setScalar(sc);
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.tinH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_herbal_balm_tin', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}