// Asset: healing_salve_jar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Sub-Category: alchemical_vessel
// Features: Wide-mouth G2 glass apothecary jar, opaque glossy swirling healing salve, hinged brass bail-lid with circular seal, front parchment plaque, and optional herb bundle + wooden spatula.

export const meta = {
    id: 'healing_salve_jar',
    name: 'Healing Salve Jar',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.26,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'consumable_potion', 'healing_salve', 'openable_lid'],
    sceneTags: ['salve', 'healing', 'jar', 'apothecary', 'potion', 'herb', 'loot', 'pickup', 'alchemy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.42, max: 0.92, step: 0.05 },
        hasHerbBundle: { type: 'boolean', group: 'structure', default: true },
        lidOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apothecary Healing Salve',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.78, hasHerbBundle: true, lidOpen: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Travel Balm Pot',
            values: { rarity: 'common', accentColor: '', fillRatio: 0.48, hasHerbBundle: false, lidOpen: 0.0, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Royal Ointment',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.90, hasHerbBundle: true, lidOpen: 0.35, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Herbal Balm',
            values: { rarity: 'epic', accentColor: '#2EE59D', fillRatio: 0.82, hasHerbBundle: true, lidOpen: 0.55, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Amber Unguent',
            values: { rarity: 'epic', accentColor: '#FF9E2C', fillRatio: 0.65, hasHerbBundle: false, lidOpen: 0.85, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['herbalist_mortar_pestle', 'bandage_roll_bundle', 'antidote_tonic_vial', 'apothecary_field_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeSmoothBlob, makeCurvedPatch, makeStrutBetween, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.42, 0.92, 0.78);
    const hasHerbBundle = options.hasHerbBundle !== undefined ? Boolean(options.hasHerbBundle) : true;
    const lidOpen = clamp(options.lidOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasHerbBundle, lidOpen, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { salve: '#8CC978', brass: '#9CA6B2', wood: '#8B5E3C', leather: '#63422B', wax: '#B84A42', bud: '#FFE082', glass: '#E2F5EC' },
        rare: { salve: '#4ED69C', brass: '#D4A24C', wood: '#9C6B3F', leather: '#5A3A22', wax: '#C93B4B', bud: '#FFF0A5', glass: '#D8F6EE' },
        epic: { salve: '#3AD4B5', brass: '#DFB054', wood: '#7D4E2D', leather: '#4B2E1E', wax: '#9E3868', bud: '#9CFCE2', glass: '#D6F3FA' },
        legendary: { salve: '#F5B841', brass: '#E8BE5A', wood: '#6E4726', leather: '#4A2B1D', wax: '#C93B4B', bud: '#FFF4B8', glass: '#FFF3D6' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const salveHex = resolveHex(accentColor, pal.salve);

    const L = strictLayout({
        S,
        rBase: 0.112 * S,
        rBelly: 0.146 * S,
        rBellyPeak: 0.149 * S,
        rShoulder: 0.128 * S,
        rNeck: 0.098 * S,
        rLip: 0.114 * S,
        rInnerMouth: 0.086 * S,
        bellyLowY: 0.075 * S,
        bellyMidY: 0.135 * S,
        shoulderY: 0.195 * S,
        neckY: 0.222 * S,
        lipBotY: 0.238 * S,
        rimTopY: 0.254 * S,
        lidThick: 0.038 * S,
        plugDepth: 0.036 * S,
        hingeZ: -(0.114 + 0.010) * S,
        hingeY: (0.254 + 0.006) * S,
        coasterH: 0.036 * S,
        plaqueW: 0.126 * S,
        plaqueH: 0.096 * S,
        plaqueD: 0.012 * S,
        plaqueY: 0.118 * S
    });

    const GLASS_PROFILE = [
        [0, 0],
        [L.rBase, 0],
        [L.rBelly, L.bellyLowY],
        [L.rBellyPeak, L.bellyMidY],
        [L.rShoulder, L.shoulderY],
        [L.rNeck, L.neckY],
        [L.rLip, L.lipBotY],
        [L.rLip, L.rimTopY]
    ];

    const evalOuterR = (y) => {
        if (y <= 0) return L.rBase;
        for (let i = 1; i < GLASS_PROFILE.length - 1; i++) {
            const [r0, y0] = GLASS_PROFILE[i];
            const [r1, y1] = GLASS_PROFILE[i + 1];
            if (y <= y1) {
                const t = y1 > y0 ? (y - y0) / (y1 - y0) : 0;
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rLip;
    };

    const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matSalve = makeMat('mat_healing_salve', 'emissive_core', {
        color: salveHex, roughness: 0.16, metalness: 0.06,
        transparent: false, depthWrite: true,
        emissive: salveHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: salveHex, dayEmissiveIntensity: 0.18,
        nightEmissive: salveHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matLidWood = makeMat('mat_lid_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matCork = makeMat('mat_lid_cork', 'wood_natural', {
        color: '#9C734B', roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_jar_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matParchment = makeMat('mat_jar_parchment', 'cloth_accent', {
        color: '#F5E9CE', roughness: 0.80, metalness: 0.0, microKind: 'cloth'
    });
    const matTwine = makeMat('mat_jar_twine', 'cloth_accent', {
        color: '#C7A97B', roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
    });
    const matHerb = makeMat('mat_herb_leaf', 'organic_skin', {
        color: '#4CA65B', roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matWax = makeMat('mat_wax_seal', 'primary_surface', {
        color: pal.wax, roughness: 0.44, metalness: 0.04
    });
    const matBud = makeMat('mat_herb_bud', 'emissive_core', {
        color: pal.bud, roughness: 0.24, metalness: 0.04,
        emissive: pal.bud, emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: pal.bud, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.bud, nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const matLabelDecal = makeCanvasDecal('mat_salve_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7EBD2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#B88940';
        ctx.lineWidth = 4;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        const cx = w * 0.5, cy = h * 0.40;
        ctx.fillStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.arc(cx, cy, 56, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(cx - 12, cy - 34, 24, 68);
        ctx.fillRect(cx - 34, cy - 12, 68, 24);

        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HEALING', cx, h * 0.72, w - 72);
        ctx.font = 'bold 30px Georgia, serif';
        ctx.fillStyle = '#3B8C5A';
        ctx.fillText('HERBAL SALVE', cx, h * 0.85, w - 72);
    }, { width: 512, height: 384, roughness: 0.78, metalness: 0.0, transparent: true });

    const matLidSealDecal = makeCanvasDecal('mat_lid_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#8C5B32';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#F5E9CE';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#E6B84C';
        ctx.fillRect(cx - 22, cy - 82, 44, 164);
        ctx.fillRect(cx - 82, cy - 22, 164, 44);

        ctx.fillStyle = '#4ED69C';
        ctx.beginPath();
        ctx.arc(cx, cy, 24, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, roughness: 0.42, metalness: 0.20, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const sHex = rHex(applied.accentColor, p.salve);
        if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
        if (matByName.mat_lid_wood) matByName.mat_lid_wood.color.set(p.wood);
        if (matByName.mat_jar_leather) matByName.mat_jar_leather.color.set(p.leather);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
        if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
        if (matByName.mat_healing_salve) {
            matByName.mat_healing_salve.color.set(sHex);
            setDayEmissive(matByName.mat_healing_salve, sHex, 0.18);
            setNightEmissive(matByName.mat_healing_salve, sHex, 1.25);
        }
        if (matByName.mat_herb_bud) {
            matByName.mat_herb_bud.color.set(p.bud);
            setDayEmissive(matByName.mat_herb_bud, p.bud, 0.12);
            setNightEmissive(matByName.mat_herb_bud, p.bud, 1.15);
        }
    });

    // ---- 1. Primary Jar Glass & Inner Opaque Salve ----
    const glassPts = [
        ...GLASS_PROFILE,
        [L.rInnerMouth, L.rimTopY],
        [L.rInnerMouth, L.neckY - 0.010 * S]
    ];
    const glassGeo = makeLatheProfile(glassPts, 24);
    const jarGlassMesh = markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false));
    animGroup.add(jarGlassMesh);
    glassGeo.dispose();

    const salveBotY = 0.016 * S;
    const salveTopY = salveBotY + (L.shoulderY - 0.014 * S - salveBotY) * fillRatio;
    const salvePts = [[0, salveBotY]];
    const salveSteps = 6;
    for (let i = 0; i <= salveSteps; i++) {
        const y = salveBotY + (i / salveSteps) * (salveTopY - salveBotY);
        const rIn = Math.max(0.03 * S, evalOuterR(y) - 0.014 * S);
        salvePts.push([rIn, y]);
    }
    salvePts.push([Math.max(0.02 * S, (evalOuterR(salveTopY) - 0.014 * S) * 0.55), salveTopY - 0.004 * S]);
    salvePts.push([0, salveTopY - 0.006 * S]);
    const salveGeo = makeLatheProfile(salvePts, 20);
    animGroup.add(markNamedPart(makeMesh('jar_inner_salve', salveGeo, matSalve, false)));
    salveGeo.dispose();

    // Sculpted creamy salve swirl crest on top of the balm
    const swirlPts = [];
    const rTopSalve = Math.max(0.03 * S, (evalOuterR(salveTopY) - 0.018 * S) * 0.62);
    for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const ang = t * Math.PI * 2.4;
        const r = rTopSalve * (1.0 - t * 0.88);
        const y = salveTopY - 0.002 * S + Math.sin(t * Math.PI) * 0.012 * S + t * 0.008 * S;
        swirlPts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
    }
    const swirlGeo = makeTaperedTube(swirlPts, [0.013 * S, 0.011 * S, 0.008 * S, 0.004 * S], 16, 8, { profile: 'round' });
    animGroup.add(makeMesh('jar_salve_swirl', swirlGeo, matSalve, false));
    swirlGeo.dispose();

    const dropGeo = makeSmoothBlob(0.011 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleY: 0.68, seed: 11 });
    for (const [idx, dx, dz, sc] of [
        [1, 0.034, 0.024, 1.0],
        [2, -0.028, 0.030, 0.82],
        [3, -0.018, -0.034, 0.90]
    ]) {
        const drop = makeMesh(`jar_salve_droplet_${idx}`, dropGeo, matSalve, false);
        drop.position.set(dx * S, salveTopY + 0.003 * S, dz * S);
        drop.scale.setScalar(sc);
        animGroup.add(drop);
    }
    dropGeo.dispose();

    // ---- 2. Secondary Base Leather Coaster, Belly Band & Front Label Plaque ----
    const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase + 0.010 * S, 0],
        [evalOuterR(L.coasterH * 0.5) + 0.008 * S, L.coasterH * 0.5],
        [evalOuterR(L.coasterH) + 0.006 * S, L.coasterH],
        [evalOuterR(L.coasterH) - 0.002 * S, L.coasterH],
        [L.rBase - 0.004 * S, 0.008 * S],
        [0, 0.008 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('jar_base_coaster', coasterGeo, matLeather)));
    coasterGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const rStud = evalOuterR(L.coasterH * 0.55) + 0.008 * S;
        const stud = makeMesh(`jar_base_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * rStud, L.coasterH * 0.55, Math.sin(a) * rStud);
        animGroup.add(stud);
    }

    const bellyBandGeo = makeLatheProfile([
        [evalOuterR(L.plaqueY - 0.024 * S) + 0.002 * S, L.plaqueY - 0.024 * S],
        [evalOuterR(L.plaqueY - 0.022 * S) + 0.006 * S, L.plaqueY - 0.022 * S],
        [evalOuterR(L.plaqueY + 0.022 * S) + 0.006 * S, L.plaqueY + 0.022 * S],
        [evalOuterR(L.plaqueY + 0.024 * S) + 0.002 * S, L.plaqueY + 0.024 * S]
    ], 24);
    animGroup.add(makeMesh('jar_belly_leather_band', bellyBandGeo, matLeather));
    bellyBandGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.005 * S, 2, 2.2));
    const plaqueMesh = markNamedPart(makeMesh('jar_label_plaque', plaqueGeo, matParchment));
    plaqueMesh.position.set(0, L.plaqueY, L.rBellyPeak + 0.006 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('jar_label_decal', plaqueMesh, matLabelDecal, [L.plaqueW * 0.88, L.plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const [idx, sx, sy] of [
        [1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]
    ]) {
        const rivet = makeMesh(`jar_label_rivet_${idx}`, studGeo, matBrass);
        rivet.scale.setScalar(0.68);
        rivet.position.set(sx * L.plaqueW * 0.42, L.plaqueY + sy * L.plaqueH * 0.40, L.rBellyPeak + 0.011 * S);
        animGroup.add(rivet);
    }

    // ---- 3. Brass Neck Bail Collar, Rear Hinge Bracket & Front Flip-Clasp ----
    const neckBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck + 0.002 * S, L.neckY - 0.009 * S],
        [L.rNeck + 0.010 * S, L.neckY - 0.007 * S],
        [L.rNeck + 0.010 * S, L.neckY + 0.007 * S],
        [L.rNeck + 0.002 * S, L.neckY + 0.009 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('jar_neck_wire_band', neckBandGeo, matBrass)));
    neckBandGeo.dispose();

    const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.2));
    const rearBracket = makeMesh('jar_hinge_bracket_back', rearBracketGeo, matBrass);
    rearBracket.position.set(0, L.neckY + 0.018 * S, L.hingeZ + 0.006 * S);
    animGroup.add(rearBracket);
    rearBracketGeo.dispose();

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const lug = makeMesh(`jar_side_lug_${tag}`, studGeo, matBrass);
        lug.scale.set(1.25, 0.95, 1.10);
        lug.position.set(sgn * (L.rNeck + 0.010 * S), L.neckY, 0);
        animGroup.add(lug);
    }

    const claspLoopPts = [
        [-0.018 * S, L.neckY + 0.002 * S, L.rNeck + 0.010 * S],
        [-0.020 * S, L.lipBotY + 0.006 * S, L.rLip + 0.012 * S],
        [0, L.rimTopY + 0.004 * S, L.rLip + 0.014 * S],
        [0.020 * S, L.lipBotY + 0.006 * S, L.rLip + 0.012 * S],
        [0.018 * S, L.neckY + 0.002 * S, L.rNeck + 0.010 * S]
    ];
    const claspLoopGeo = makeTaperedTube(claspLoopPts, 0.0045 * S, 12, 6, { profile: 'round' });
    animGroup.add(makeMesh('jar_front_clasp_loop', claspLoopGeo, matBrass));
    claspLoopGeo.dispose();

    const claspTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.3));
    const claspTab = makeMesh('jar_front_clasp_tab', claspTabGeo, matBrass);
    claspTab.position.set(0, L.neckY - 0.008 * S, L.rNeck + 0.014 * S);
    claspTab.rotation.x = 0.24;
    animGroup.add(claspTab);
    claspTabGeo.dispose();

    // ---- 4. Articulated Hinged Lid (Zeroed Rest Pose + lidOpen Offset Sink) ----
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: lidOpen
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-lidOpen * Math.PI * 0.48, 0, 0] });
    const lidCenterZ = -L.hingeZ;

    const hingePinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.044 * S, 8);
    hingePinGeo.rotateZ(Math.PI * 0.5);
    const hingePin = makeMesh('lid_hinge_knuckle', hingePinGeo, matBrass);
    hingePin.position.set(0, 0, 0);
    lidOffset.add(hingePin);
    hingePinGeo.dispose();

    const corkPlugGeo = makeLatheProfile([
        [0, -L.plugDepth],
        [L.rInnerMouth * 0.84, -L.plugDepth],
        [L.rInnerMouth * 0.94, -0.004 * S],
        [0, -0.004 * S]
    ], 18);
    const corkPlug = markNamedPart(makeMesh('lid_cork_plug', corkPlugGeo, matCork));
    corkPlug.position.set(0, 0, lidCenterZ);
    lidOffset.add(corkPlug);
    corkPlugGeo.dispose();

    const lidCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.005 * S],
        [L.rLip * 1.03, -0.005 * S],
        [L.rLip * 1.06, 0.012 * S],
        [L.rLip * 0.94, L.lidThick - 0.005 * S],
        [L.rLip * 0.84, L.lidThick],
        [0, L.lidThick]
    ], 24));
    const lidCapMesh = markNamedPart(makeMesh('lid_wood_cap', lidCapGeo, matLidWood));
    lidCapMesh.position.set(0, 0, lidCenterZ);
    lidOffset.add(lidCapMesh);
    lidCapGeo.dispose();

    const lidBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rLip * 0.72, L.lidThick - 0.002 * S],
        [L.rLip * 0.86, L.lidThick - 0.002 * S],
        [L.rLip * 0.86, L.lidThick + 0.005 * S],
        [L.rLip * 0.74, L.lidThick + 0.005 * S],
        [L.rLip * 0.72, L.lidThick - 0.002 * S]
    ], 22));
    const lidBezel = makeMesh('lid_brass_bezel', lidBezelGeo, matBrass);
    lidBezel.position.set(0, 0, lidCenterZ);
    lidOffset.add(lidBezel);
    lidBezelGeo.dispose();

    const lidStrapArmGeo = makeStrutBetween(
        'lid_hinge_arm',
        [0, 0, 0],
        [0, 0.010 * S, lidCenterZ - L.rLip * 0.82],
        0.006 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 8 }
    );
    lidOffset.add(lidStrapArmGeo);

    const lidThumbPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.2));
    const lidThumbPull = makeMesh('lid_front_thumb_pull', lidThumbPullGeo, matBrass);
    lidThumbPull.position.set(0, 0.008 * S, lidCenterZ + L.rLip * 1.06);
    lidOffset.add(lidThumbPull);
    lidThumbPullGeo.dispose();

    const sealDiam = L.rLip * 1.34;
    mountSurfaceDecal('lid_top_medallion_decal', lidCapMesh, matLidSealDecal, [sealDiam, sealDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    // ---- 5. Tertiary Narrative Structure: Twine Collar, Herb Sprig, Wooden Spatula & Wax Tag ----
    if (hasHerbBundle) {
        const twineGeo = wrapRibbonOnSurface(
            (y) => evalOuterR(y) + 0.008 * S,
            L.neckY - 0.016 * S,
            L.neckY + 0.004 * S,
            { turns: 2.5, samples: 40, thickness: 0.0055 * S, width: 0.007 * S, embed: 0.001 * S, profile: 'round' }
        );
        animGroup.add(markNamedPart(makeMesh('jar_twine_collar', twineGeo, matTwine)));
        twineGeo.dispose();

        // Asymmetric herb sprig tucked on right-front shoulder (-48 deg azimuth)
        const herbAng = -0.84;
        const hSin = Math.sin(herbAng), hCos = Math.cos(herbAng);
        const rHerbBase = L.rNeck + 0.014 * S;
        const stemPts = [
            [hSin * rHerbBase, L.neckY - 0.012 * S, hCos * rHerbBase],
            [hSin * (rHerbBase + 0.018 * S), L.neckY + 0.016 * S, hCos * (rHerbBase + 0.018 * S)],
            [hSin * (rHerbBase + 0.036 * S), L.rimTopY + 0.020 * S, hCos * (rHerbBase + 0.036 * S)],
            [hSin * (rHerbBase + 0.048 * S), L.rimTopY + 0.056 * S, hCos * (rHerbBase + 0.048 * S)]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.0045 * S, 0.0038 * S, 0.0028 * S], 10, 6, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('herb_sprig_stem', stemGeo, matHerb)));
        stemGeo.dispose();

        const leafGeo = makeCurvedPatch(0.028 * S, 0.052 * S, 0.005 * S, 0.25, 0.35, { segX: 4, segY: 5, oval: 0.92 });
        const leafDefs = [
            [1, stemPts[1], -0.45, herbAng + 0.45, 0.22],
            [2, stemPts[2], -0.58, herbAng - 0.50, -0.18],
            [3, stemPts[3], -0.35, herbAng + 0.12, 0.08]
        ];
        for (const [idx, pos, rx, ry, rz] of leafDefs) {
            const leaf = makeMesh(`herb_sprig_leaf_${idx}`, leafGeo, matHerb);
            leaf.position.set(pos[0], pos[1], pos[2]);
            leaf.rotation.set(rx + (rand() - 0.5) * 0.08, ry, rz + (rand() - 0.5) * 0.08);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const budGeo = makeSmoothBlob(0.0095 * S, { wSeg: 8, hSeg: 6, amp: 0.12, seed: 29 });
        for (const [idx, ox, oy, oz] of [
            [1, 0.008, 0.012, 0.006],
            [2, -0.006, 0.018, -0.005]
        ]) {
            const bud = makeMesh(`herb_sprig_bud_${idx}`, budGeo, matBud, false);
            bud.position.set(stemPts[3][0] + ox * S, stemPts[3][1] + oy * S, stemPts[3][2] + oz * S);
            animGroup.add(bud);
        }
        budGeo.dispose();

        // Hanging parchment tag + wax seal on left-front flank (+56 deg azimuth, clear of glass belly)
        const tagAng = 0.98;
        const tSin = Math.sin(tagAng), tCos = Math.cos(tagAng);
        const rTag = L.rBellyPeak + 0.014 * S;
        const tagTopY = L.plaqueY + 0.044 * S;
        const tagCenterY = L.plaqueY + 0.012 * S;
        const cordPts = [
            [tSin * (L.rNeck + 0.012 * S), L.neckY - 0.006 * S, tCos * (L.rNeck + 0.012 * S)],
            [tSin * (rTag - 0.004 * S), L.shoulderY - 0.004 * S, tCos * (rTag - 0.004 * S)],
            [tSin * rTag, tagTopY, tCos * rTag]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0028 * S, 8, 5, { profile: 'round' });
        animGroup.add(makeMesh('jar_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.006 * S, 0.002 * S, 1, 2.3);
        const tagMesh = markNamedPart(makeMesh('jar_hanging_tag', tagGeo, matParchment));
        tagMesh.position.set(tSin * rTag, tagCenterY, tCos * rTag);
        tagMesh.rotation.set(0.06, tagAng, -0.05);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const waxGeo = makeSmoothBlob(0.013 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleZ: 0.42, seed: 47 });
        const waxMesh = makeMesh('jar_tag_wax_seal', waxGeo, matWax);
        waxMesh.position.set(tSin * (rTag + 0.005 * S), tagCenterY + 0.012 * S, tCos * (rTag + 0.005 * S));
        waxMesh.rotation.y = tagAng;
        animGroup.add(waxMesh);
        waxGeo.dispose();

        // Tucked wooden apothecary salve spatula on left-back flank (+132 deg azimuth)
        const spatAng = 2.30;
        const sSin = Math.sin(spatAng), sCos = Math.cos(spatAng);
        const rSpatBot = L.rBellyPeak + 0.016 * S;
        const rSpatTop = L.rLip + 0.026 * S;
        const spatGroup = new THREE.Group();
        spatGroup.name = 'apothecary_spatula_group';
        const spatBot = [sSin * rSpatBot, L.bellyLowY + 0.020 * S, sCos * rSpatBot];
        const spatTop = [sSin * rSpatTop, L.rimTopY + 0.058 * S, sCos * rSpatTop];
        const spatHandle = makeStrutBetween('jar_spatula_handle', spatBot, spatTop, [0.006 * S, 0.0045 * S], matLidWood, {
            embed: 0.004 * S, radialSeg: 8
        });
        spatGroup.add(spatHandle);

        const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.007 * S, 0.003 * S, 1, 2.4));
        const paddleMesh = markNamedPart(makeMesh('jar_spatula_paddle', paddleGeo, matLidWood));
        paddleMesh.position.set(spatTop[0], spatTop[1] + 0.014 * S, spatTop[2]);
        paddleMesh.rotation.set(0.08, spatAng, 0.06);
        spatGroup.add(paddleMesh);
        paddleGeo.dispose();

        const tiePts = [
            [sSin * (L.rNeck + 0.010 * S), L.neckY - 0.004 * S, sCos * (L.rNeck + 0.010 * S)],
            [sSin * (rSpatBot * 0.52 + rSpatTop * 0.48), L.neckY - 0.002 * S, sCos * (rSpatBot * 0.52 + rSpatTop * 0.48)]
        ];
        const tieGeo = makeTaperedTube(tiePts, 0.0042 * S, 6, 6, { profile: 'round' });
        spatGroup.add(makeMesh('jar_spatula_twine_tie', tieGeo, matTwine));
        tieGeo.dispose();

        animGroup.add(spatGroup);
    }

    studGeo.dispose();

    // ---- 6. Mandatory Socket, Physics Collider & Finalization ----
    addSocket('pickup_center', animGroup, [0, L.rimTopY * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_salve_jar_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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