// Asset: sapphire_mana_amulet | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Faceted sapphire mana core in baroque filigree frame + orbiting mana halo + velvet relic stand

export const meta = {
    id: 'sapphire_mana_amulet',
    name: 'Sapphire Mana Amulet',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_relic', 'mana_restore'],
    sceneTags: ['amulet', 'sapphire', 'mana', 'relic', 'gem', 'loot', 'pickup', 'magic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasManaHalo: { type: 'boolean', group: 'structure', default: true },
        hasChainStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Sapphire Amulet',
            values: { rarity: 'epic', accentColor: '', gemScale: 1.0, hasManaHalo: true, hasChainStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Traveler Pendant',
            values: { rarity: 'rare', accentColor: '', gemScale: 0.82, hasManaHalo: false, hasChainStand: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Archmage Relic',
            values: { rarity: 'legendary', accentColor: '', gemScale: 1.22, hasManaHalo: true, hasChainStand: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Mana Surge',
            values: { rarity: 'epic', accentColor: '#00E5FF', gemScale: 1.05, hasManaHalo: true, hasChainStand: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gilded Royal Talisman',
            values: { rarity: 'legendary', accentColor: '#3B82F6', gemScale: 1.10, hasManaHalo: false, hasChainStand: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'ruby_health_talisman', 'arcane_spellbook_relic', 'astral_mana_crystal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeSkinnedTube, mountPivotAtLocal, makeOffsetGroup, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemScale = clamp(options.gemScale, 0.80, 1.25, 1.0);
    const hasManaHalo = options.hasManaHalo !== undefined ? Boolean(options.hasManaHalo) : true;
    const hasChainStand = options.hasChainStand !== undefined ? Boolean(options.hasChainStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, gemScale, hasManaHalo, hasChainStand, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { metal: '#B8C4D0', trim: '#4B5568', enamel: '#1D3564', velvet: '#263459', gem: '#2563EB', core: '#38BDF8' },
        epic: { metal: '#D4A24C', trim: '#5B4530', enamel: '#1B2D5C', velvet: '#3A234E', gem: '#1D4ED8', core: '#00E5FF' },
        legendary: { metal: '#E6B84C', trim: '#6B4226', enamel: '#14224A', velvet: '#521B3A', gem: '#2F6FD6', core: '#5EEAD4' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);
    const gemHex = resolveHex(accentColor, pal.gem);

    const cushionH = hasChainStand ? 0.072 * S : 0.0;
    const rFrame = 0.128 * S;
    const rGem = 0.078 * S * gemScale;
    const gemDepth = 0.056 * S * gemScale;
    const frameThick = 0.042 * S;
    const footH = 0.036 * S;
    const centerY = cushionH + footH + rFrame;
    const rBackFlat = rFrame * 0.72;
    const rRing = Math.max(rFrame * 1.48, rFrame + 0.068 * S);

    const L = strictLayout({
        S, gemScale, hasManaHalo, hasChainStand,
        cushionH, footH, rFrame, rGem, gemDepth, frameThick, centerY,
        rBail: 0.036 * S, rBackFlat, rBackDecal: rBackFlat * 0.84,
        rRing, rCushion: 0.165 * S
    });

    const matMetal = makeMat('mat_amulet_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_amulet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matEnamel = makeMat('mat_amulet_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.44, metalness: 0.10, aoMode: 'cool'
    });
    const matVelvet = makeMat('mat_amulet_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matSapphire = makeMat('mat_amulet_sapphire', 'glass_clear', {
        color: gemHex, roughness: 0.09, metalness: 0.16,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matManaCore = makeMat('mat_amulet_mana_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHaloRing = makeMat('mat_amulet_halo_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
        aoAxis: 'radial_y',
        emissive: coreHex, emissiveIntensity: nightMode ? 0.72 : 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });

    const matBackDecal = makeCanvasDecal('mat_amulet_back_rune', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#16254A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.022;
        ctx.strokeStyle = '#38BDF8';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rr = i % 2 === 0 ? r * 0.72 : r * 0.34;
            const px = cx + Math.cos(a) * rr;
            const py = cy + Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#E6B84C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.14,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        const gHex = rHex(applied.accentColor, p.gem);
        if (matByName.mat_amulet_metal) matByName.mat_amulet_metal.color.set(p.metal);
        if (matByName.mat_amulet_trim) matByName.mat_amulet_trim.color.set(p.trim);
        if (matByName.mat_amulet_enamel) matByName.mat_amulet_enamel.color.set(p.enamel);
        if (matByName.mat_amulet_velvet) matByName.mat_amulet_velvet.color.set(p.velvet);
        if (matByName.mat_amulet_sapphire) matByName.mat_amulet_sapphire.color.set(gHex);
        if (matByName.mat_amulet_mana_core) {
            matByName.mat_amulet_mana_core.color.set(cHex);
            setDayEmissive(matByName.mat_amulet_mana_core, cHex, 0.38);
            setNightEmissive(matByName.mat_amulet_mana_core, cHex, 1.55);
        }
        if (matByName.mat_amulet_halo_ring) {
            matByName.mat_amulet_halo_ring.color.set(p.metal);
            setDayEmissive(matByName.mat_amulet_halo_ring, cHex, 0.12);
            setNightEmissive(matByName.mat_amulet_halo_ring, cHex, 0.72);
        }
        if (matByName.mat_amulet_back_rune) {
            setDayEmissive(matByName.mat_amulet_back_rune, cHex, 0.14);
            setNightEmissive(matByName.mat_amulet_back_rune, cHex, 0.65);
        }
    });

    // Primary Medallion Frame (rotated so +Y lathe axis faces +Z)
    const outerFrameGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFrame * 0.74, -L.frameThick * 0.48],
        [L.rFrame * 0.96, -L.frameThick * 0.42],
        [L.rFrame, -L.frameThick * 0.14],
        [L.rFrame, L.frameThick * 0.14],
        [L.rFrame * 0.94, L.frameThick * 0.44],
        [L.rFrame * 0.76, L.frameThick * 0.48],
        [L.rFrame * 0.72, L.frameThick * 0.24],
        [L.rFrame * 0.72, -L.frameThick * 0.24],
        [L.rFrame * 0.74, -L.frameThick * 0.48]
    ], 16));
    const outerFrame = markNamedPart(makeMesh('amulet_frame_outer', outerFrameGeo, matMetal));
    outerFrame.rotation.x = Math.PI * 0.5;
    outerFrame.position.set(0, L.centerY, 0);
    animGroup.add(outerFrame);
    outerFrameGeo.dispose();

    const enamelRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFrame * 0.75, L.frameThick * 0.16],
        [L.rFrame * 0.91, L.frameThick * 0.18],
        [L.rFrame * 0.91, L.frameThick * 0.54],
        [L.rFrame * 0.77, L.frameThick * 0.54],
        [L.rFrame * 0.75, L.frameThick * 0.16]
    ], 16));
    const enamelRing = makeMesh('amulet_frame_enamel', enamelRingGeo, matEnamel);
    enamelRing.rotation.x = Math.PI * 0.5;
    enamelRing.position.set(0, L.centerY, 0);
    animGroup.add(enamelRing);
    enamelRingGeo.dispose();

    const innerBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGem * 0.78, -L.frameThick * 0.36],
        [L.rFrame * 0.76, -L.frameThick * 0.36],
        [L.rFrame * 0.76, L.frameThick * 0.32],
        [L.rGem * 0.94, L.frameThick * 0.32],
        [L.rGem * 0.78, -L.frameThick * 0.36]
    ], 12));
    const innerBezel = makeMesh('amulet_frame_inner_bezel', innerBezelGeo, matTrim);
    innerBezel.rotation.x = Math.PI * 0.5;
    innerBezel.position.set(0, L.centerY, 0);
    animGroup.add(innerBezel);
    innerBezelGeo.dispose();

    // Solid Engraved Back Plate + Circular Rune Decal (Back-3/4 Polish)
    const backPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.frameThick * 0.58],
        [L.rBackFlat, -L.frameThick * 0.58],
        [L.rFrame * 0.82, -L.frameThick * 0.42],
        [L.rFrame * 0.82, -L.frameThick * 0.18],
        [0, -L.frameThick * 0.18]
    ], 16));
    const backPlate = markNamedPart(makeMesh('amulet_back_plate', backPlateGeo, matTrim));
    backPlate.rotation.x = Math.PI * 0.5;
    backPlate.position.set(0, L.centerY, 0);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    mountSurfaceDecal('amulet_back_rune_decal', backPlate, matBackDecal, [L.rBackDecal * 2, L.rBackDecal * 2], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // Core Pivot: Faceted Sapphire Outer Shell + Opaque Glowing Inner Mana Core
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'YXZ', axes: ['z'],
        limitsDeg: { z: [-180, 180] },
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0.0, bobHz: 0.8 }
    });

    const gemRawGeo = makeLatheProfile([
        [0, -L.gemDepth * 0.42],
        [L.rGem * 0.84, -L.gemDepth * 0.10],
        [L.rGem, L.gemDepth * 0.18],
        [L.rGem * 0.70, L.gemDepth * 0.88],
        [0, L.gemDepth * 0.94]
    ], 8);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo));
    const sapphireMesh = markNamedPart(makeMesh('amulet_sapphire_gem', gemGeo, matSapphire, false));
    sapphireMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(sapphireMesh);
    gemGeo.dispose();

    const coreRawGeo = makeLatheProfile([
        [0, -L.gemDepth * 0.22],
        [L.rGem * 0.52, L.gemDepth * 0.12],
        [L.rGem * 0.36, L.gemDepth * 0.54],
        [0, L.gemDepth * 0.60]
    ], 8);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(coreRawGeo));
    const manaCoreMesh = markNamedPart(makeMesh('amulet_mana_core', coreGeo, matManaCore, false));
    manaCoreMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(manaCoreMesh);
    coreGeo.dispose();

    // 4 Sculpted Cardinal Claws + 4 Diagonal Chunky Rivets
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const c = Math.cos(a), s = Math.sin(a);
        const clawPts = [
            [c * L.rFrame * 0.96, L.centerY + s * L.rFrame * 0.96, -L.frameThick * 0.10],
            [c * L.rFrame * 0.90, L.centerY + s * L.rFrame * 0.90, L.frameThick * 0.56],
            [c * (L.rGem * 0.96), L.centerY + s * (L.rGem * 0.96), L.gemDepth * 0.72],
            [c * (L.rGem * 0.74), L.centerY + s * (L.rGem * 0.74), L.gemDepth * 0.84]
        ];
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(clawPts, [0.014 * S, 0.013 * S, 0.011 * S, 0.007 * S], 10, 6, { profile: 'strap' }));
        animGroup.add(makeMesh(`amulet_claw_${i + 1}`, clawGeo, matMetal));
        clawGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const rMid = L.rFrame * 0.84;
        const riv = makeMesh(`amulet_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(Math.cos(a) * rMid, L.centerY + Math.sin(a) * rMid, L.frameThick * 0.54);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Top Bail Crown & Suspension Ring
    const bailBaseY = L.centerY + L.rFrame * 0.92;
    const bailCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.046 * S, 0.010 * S, 2, 2.3, 0.78));
    const bailCrown = markNamedPart(makeMesh('amulet_bail_crown', bailCrownGeo, matMetal));
    bailCrown.position.set(0, bailBaseY + 0.016 * S, 0);
    animGroup.add(bailCrown);
    bailCrownGeo.dispose();

    const bailRingPts = [];
    const bailCenterY = bailBaseY + 0.052 * S;
    for (let i = 0; i <= 14; i++) {
        const t = (i / 14) * Math.PI * 2;
        bailRingPts.push([Math.cos(t) * L.rBail, bailCenterY + Math.sin(t) * L.rBail, 0]);
    }
    const bailRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(bailRingPts, 0.009 * S, 16, 8, { closed: true }));
    animGroup.add(markNamedPart(makeMesh('amulet_bail_ring', bailRingGeo, matMetal)));
    bailRingGeo.dispose();

    // Bilateral Winged Filigree Scrolls
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const scrollPts = [
            [sgn * L.rFrame * 0.90, L.centerY - 0.045 * S, 0],
            [sgn * (L.rFrame + 0.032 * S), L.centerY - 0.010 * S, 0.008 * S],
            [sgn * (L.rFrame + 0.028 * S), L.centerY + 0.052 * S, 0.004 * S],
            [sgn * (L.rFrame * 0.86), L.centerY + 0.088 * S, 0]
        ];
        const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(scrollPts, [0.011 * S, 0.014 * S, 0.012 * S, 0.008 * S], 12, 6, { profile: 'strap' }));
        animGroup.add(makeMesh(`amulet_wing_scroll_${side}`, scrollGeo, matMetal));
        scrollGeo.dispose();
    }

    // Lower Ornate Finial & Stable Display Foot (Grounds clean when hasChainStand === false)
    const finialTopY = L.centerY - L.rFrame * 0.88;
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cushionH],
        [0.058 * S, L.cushionH],
        [0.064 * S, L.cushionH + 0.014 * S],
        [0.030 * S, L.cushionH + L.footH * 0.65],
        [0.038 * S, finialTopY + 0.012 * S],
        [0, finialTopY + 0.012 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('amulet_pedestal_foot', footGeo, matMetal)));
    footGeo.dispose();

    const lowerDropGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.030 * S, 0.030 * S, 0.006 * S, 2, 2.2));
    const lowerDrop = makeMesh('amulet_lower_finial', lowerDropGeo, matEnamel);
    lowerDrop.position.set(0, L.cushionH + L.footH * 0.52, 0.024 * S);
    lowerDrop.rotation.z = Math.PI * 0.25;
    animGroup.add(lowerDrop);
    lowerDropGeo.dispose();

    // Asymmetric Skinned Arcane Tassel on Right Scroll (handheld_showcase tassel chain)
    const tasselOrigin = [-(L.rFrame + 0.022 * S), L.centerY - 0.022 * S, 0.008 * S];
    const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, tasselOrigin, {
        role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-28, 28], z: [-28, 28] }
    });
    const claspGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    tasselPivot.add(makeMesh('amulet_tassel_clasp', claspGeo, matMetal));
    claspGeo.dispose();

    const tasselPts = [
        [0, 0, 0],
        [-0.008 * S, -0.038 * S, 0.006 * S],
        [-0.016 * S, -0.078 * S, 0.002 * S],
        [-0.020 * S, -0.112 * S, -0.004 * S]
    ];
    const tasselRig = makeSkinnedTube('amulet_tassel', tasselPts, [0.008 * S, 0.011 * S, 0.013 * S, 0.006 * S], matVelvet, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
        ignoreGroundAlign: true, profile: 'ribbon', aspect: 1.35, tubularSeg: 10, radialSeg: 6
    });
    tasselRig.bones.forEach((b) => registerJoint(b, {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
        axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-22, 22] }
    }));

    // Optional Velvet Relic Cushion & Draped Chain (hasChainStand)
    if (L.hasChainStand) {
        const cushionGeo = makeLatheProfile([
            [0, 0],
            [L.rCushion * 0.88, 0],
            [L.rCushion, L.cushionH * 0.45],
            [L.rCushion * 0.90, L.cushionH * 0.94],
            [L.rCushion * 0.42, L.cushionH * 1.06],
            [0, L.cushionH * 0.92]
        ], 18);
        animGroup.add(markNamedPart(makeMesh('amulet_velvet_cushion', cushionGeo, matVelvet)));
        cushionGeo.dispose();

        const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rCushion * 0.95, 0],
            [L.rCushion * 0.97, 0.016 * S],
            [L.rCushion * 0.86, 0.018 * S],
            [0, 0.008 * S]
        ], 18));
        animGroup.add(makeMesh('amulet_cushion_trim', plinthTrimGeo, matMetal));
        plinthTrimGeo.dispose();

        // Draped Chain Looping from Bail Down Around Cushion
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const chainPts = [
                [sgn * L.rBail * 0.72, bailCenterY + 0.006 * S, -0.004 * S],
                [sgn * (L.rFrame + 0.042 * S), L.centerY + 0.06 * S, -0.042 * S],
                [sgn * (L.rCushion * 0.92), L.cushionH * 0.85, -0.065 * S],
                [sgn * (L.rCushion * 0.88), L.cushionH * 0.42, 0.055 * S],
                [sgn * 0.032 * S, L.cushionH * 0.46, L.rCushion * 0.86]
            ];
            const chainGeo = makeTaperedTube(chainPts, 0.0085 * S, 16, 6, { profile: 'round' });
            animGroup.add(makeMesh(`amulet_chain_strand_${side}`, chainGeo, matMetal));
            chainGeo.dispose();
        }
    }

    // Optional Orbiting Arcane Mana Halo Ring + Floating Motes (hasManaHalo)
    if (L.hasManaHalo) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.centerY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.26, 0, -0.18] });

        const haloPts = [];
        for (let i = 0; i <= 24; i++) {
            const t = (i / 24) * Math.PI * 2;
            haloPts.push([Math.cos(t) * L.rRing, 0, Math.sin(t) * L.rRing]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(haloPts, 0.0075 * S, 24, 8, { closed: true, profile: 'strap' }));
        const haloMesh = markNamedPart(makeMesh('amulet_mana_halo_ring', haloGeo, matHaloRing, false));
        haloMesh.userData.allowFloat = true;
        ring1Offset.add(haloMesh);
        haloGeo.dispose();

        const moteRawGeo = makeLatheProfile([
            [0, -0.018 * S], [0.013 * S, 0], [0, 0.018 * S]
        ], 6);
        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(moteRawGeo));
        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI * 2) / 3 + 0.35;
            const orb = makeMesh(`orb_${i + 1}`, moteGeo, matManaCore, false);
            orb.position.set(Math.cos(a) * L.rRing, 0.014 * S, Math.sin(a) * L.rRing);
            orb.userData.allowFloat = true;
            ring1Offset.add(orb);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_amulet_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}