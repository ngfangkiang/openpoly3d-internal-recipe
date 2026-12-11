// Asset: purple_slayer_gate_key | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (handheld_showcase) | Stylized Vinyl-Hero Dark-Fantasy Gate Key
// Articulated core_pivot (amethyst Slayer core), ring_1_pivot (rune halo), & skinned seal tassel

export const meta = {
    id: 'purple_slayer_gate_key',
    name: 'Purple Slayer Gate Key',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'quest_key', 'gate_unlock_relic'],
    sceneTags: ['key', 'gate_key', 'slayer', 'purple', 'relic', 'loot', 'pickup', 'dungeon', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.24, step: 0.06 },
        hasCrownHorns: { type: 'boolean', group: 'structure', default: true },
        hasSealTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Slayer Gate Key',
            values: { rarity: 'epic', accentColor: '', shaftLength: 1.0, hasCrownHorns: true, hasSealTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Vault Crypt Key',
            values: { rarity: 'rare', accentColor: '', shaftLength: 0.78, hasCrownHorns: false, hasSealTassel: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign Abyss Key',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 1.24, hasCrownHorns: true, hasSealTassel: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Awakened Night Relic',
            values: { rarity: 'epic', accentColor: '#C77DFF', shaftLength: 1.06, hasCrownHorns: true, hasSealTassel: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Horned War Key',
            values: { rarity: 'legendary', accentColor: '#FF3B9A', shaftLength: 0.94, hasCrownHorns: true, hasSealTassel: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['obsidian_slayer_gate_arch', 'amethyst_soul_crystal_orb', 'runed_iron_boss_chest', 'violet_slayer_greatsword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot,
        makeSkinnedTube, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.78, 1.24, 1.0);
    const hasCrownHorns = options.hasCrownHorns !== undefined ? Boolean(options.hasCrownHorns) : true;
    const hasSealTassel = options.hasSealTassel !== undefined ? Boolean(options.hasSealTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, hasCrownHorns, hasSealTassel, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { iron: '#3A4254', trim: '#4A3F78', brass: '#B8C4D0', grip: '#32364A', core: '#7B61FF', glow: '#A78BFA' },
        epic: { iron: '#2E303D', trim: '#4E2A6E', brass: '#D4A24C', grip: '#4A2346', core: '#9D4EDD', glow: '#C77DFF' },
        legendary: { iron: '#252230', trim: '#5B225E', brass: '#E6B84C', grip: '#5C1E3A', core: '#D946EF', glow: '#FF3B9A' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);
    const glowHex = resolveHex(accentColor, pal.glow);

    const footH = 0.054 * S;
    const shaftLen = 0.215 * S * shaftLength;
    const shaftTopY = footH - 0.010 * S + shaftLen;
    const collarH = 0.064 * S;
    const collarY = shaftTopY + collarH * 0.44;
    const bowHalfW = 0.104 * S;
    const bowHalfH = 0.102 * S;
    const bowCenterY = collarY + collarH * 0.42 + bowHalfH * 0.92;

    const L = strictLayout({
        S,
        shaftLength,
        hasCrownHorns,
        hasSealTassel,
        footH,
        rFoot: 0.066 * S,
        rShaft: 0.022 * S,
        shaftBotY: footH - 0.010 * S,
        shaftTopY,
        shaftLen,
        bitBotY: footH + 0.008 * S,
        bitH: Math.min(0.126 * S * shaftLength, shaftLen * 0.62),
        bitLenX: 0.114 * S,
        bitDepth: 0.022 * S,
        collarW: 0.132 * S,
        collarH,
        collarD: 0.050 * S,
        collarY,
        bowHalfW,
        bowHalfH,
        bowDepth: 0.036 * S,
        rAperture: 0.058 * S,
        bowCenterY,
        rHaloInner: 0.174 * S,
        rHaloOuter: 0.186 * S,
        tasselX: -(0.132 * S * 0.5 + 0.014 * S),
        tasselY: collarY - 0.014 * S
    });

    const matIron = makeMat('mat_key_iron', 'primary_surface', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_key_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.44,
        metalness: 0.36,
        hdrMetalness: 0.70,
        microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_key_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matGrip = makeMat('mat_key_grip', 'cloth_accent', {
        color: pal.grip,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matCore = makeMat('mat_key_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.18,
        aoAxis: 'uniform',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matHaloRing = makeMat('mat_key_halo_ring', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'uniform'
    });

    const matSigilDecal = makeCanvasDecal('mat_key_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#191426';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.036;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.64);
        ctx.lineTo(cx, cy + r * 0.66);
        ctx.moveTo(cx - r * 0.42, cy - r * 0.18);
        ctx.lineTo(cx, cy - r * 0.54);
        ctx.lineTo(cx + r * 0.42, cy - r * 0.18);
        ctx.moveTo(cx - r * 0.34, cy + r * 0.22);
        ctx.lineTo(cx + r * 0.34, cy + r * 0.22);
        ctx.moveTo(cx - r * 0.22, cy - r * 0.02);
        ctx.lineTo(cx + r * 0.22, cy - r * 0.02);
        ctx.stroke();

        ctx.fillStyle = '#FFF6FF';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.22);
        ctx.lineTo(cx + r * 0.12, cy);
        ctx.lineTo(cx, cy + r * 0.22);
        ctx.lineTo(cx - r * 0.12, cy);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 512,
        clipCircle: true,
        transparent: true,
        roughness: 0.28,
        metalness: 0.15,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_key_iron) matByName.mat_key_iron.color.set(p.iron);
        if (matByName.mat_key_trim) matByName.mat_key_trim.color.set(p.trim);
        if (matByName.mat_key_brass) matByName.mat_key_brass.color.set(p.brass);
        if (matByName.mat_key_halo_ring) matByName.mat_key_halo_ring.color.set(p.brass);
        if (matByName.mat_key_grip) matByName.mat_key_grip.color.set(p.grip);
        if (matByName.mat_key_core) {
            matByName.mat_key_core.color.set(cHex);
            setDayEmissive(matByName.mat_key_core, gHex, 0.45);
            setNightEmissive(matByName.mat_key_core, gHex, 1.55);
        }
        if (matByName.mat_key_sigil_decal) {
            setDayEmissive(matByName.mat_key_sigil_decal, gHex, 0.28);
            setNightEmissive(matByName.mat_key_sigil_decal, gHex, 1.25);
        }
    });

    // 1. Armored Octagonal Base Finial Foot (solid floor contact at y = 0)
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot, 0.014 * S],
        [L.rFoot * 0.80, 0.028 * S],
        [L.rShaft * 1.55, 0.036 * S],
        [L.rShaft * 1.55, 0.046 * S],
        [L.rShaft * 1.10, L.footH],
        [0, L.footH]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('key_base_foot', footGeo, matIron)));
    footGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.030 * S, 0.022 * S, 0.004 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const claw = makeMesh(`key_base_claw_${i + 1}`, clawGeo, matBrass);
        claw.position.set(Math.cos(ang) * L.rFoot * 0.80, 0.020 * S, Math.sin(ang) * L.rFoot * 0.80);
        claw.rotation.y = -ang;
        animGroup.add(claw);
    }
    clawGeo.dispose();

    // 2. Sculpted Key Shaft, Brass Collar Rings, Leather Grip Wrap & Spine Conduits
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft, L.shaftBotY],
        [L.rShaft * 1.12, L.shaftBotY + L.shaftLen * 0.42],
        [L.rShaft * 0.96, L.shaftBotY + L.shaftLen * 0.60],
        [L.rShaft * 1.08, L.shaftTopY + 0.014 * S],
        [0, L.shaftTopY + 0.014 * S]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('key_shaft_core', shaftGeo, matIron)));
    shaftGeo.dispose();

    const ringYList = [
        L.shaftBotY + 0.012 * S,
        L.shaftBotY + L.shaftLen * 0.54,
        L.shaftTopY - 0.012 * S
    ];
    for (const [idx, ry] of ringYList.entries()) {
        const rGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, ry - 0.009 * S],
            [L.rShaft * 1.44, ry - 0.007 * S],
            [L.rShaft * 1.48, ry],
            [L.rShaft * 1.44, ry + 0.007 * S],
            [0, ry + 0.009 * S]
        ], 8));
        animGroup.add(makeMesh(`key_shaft_ring_${idx + 1}`, rGeo, matBrass));
        rGeo.dispose();
    }

    const gripY0 = L.shaftBotY + L.shaftLen * 0.58;
    const gripY1 = L.shaftTopY - 0.020 * S;
    const gripGeo = wrapRibbonOnSurface(L.rShaft * 1.06, gripY0, gripY1, {
        turns: 3.5,
        samples: 28,
        thickness: 0.0045 * S,
        width: 0.014 * S,
        embed: 0.001 * S,
        profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('key_shaft_grip', gripGeo, matGrip)));
    gripGeo.dispose();

    const conduitH = L.shaftLen * 0.44;
    const conduitGeo = makeRoundedBox(0.009 * S, conduitH, 0.008 * S, 0.0025 * S, 1, 2.2);
    for (const [sideTag, sgn] of [['f', 1], ['b', -1]]) {
        const conduit = makeMesh(`key_shaft_conduit_${sideTag}`, conduitGeo, matCore, false);
        conduit.position.set(0, L.shaftBotY + conduitH * 0.5 + 0.018 * S, sgn * (L.rShaft + 0.003 * S));
        animGroup.add(conduit);
    }
    conduitGeo.dispose();

    // 3. Heavy Warded Key Bit (Asymmetric +X Slayer Teeth + -X Counter-Spur)
    const b0 = L.bitBotY;
    const bH = L.bitH;
    const bX = L.bitLenX;
    const bitPts = [
        [0, b0],
        [bX * 0.88, b0],
        [bX, b0 + bH * 0.14],
        [bX, b0 + bH * 0.30],
        [bX * 0.62, b0 + bH * 0.30],
        [bX * 0.62, b0 + bH * 0.46],
        [bX * 0.96, b0 + bH * 0.46],
        [bX * 0.96, b0 + bH * 0.68],
        [bX * 0.56, b0 + bH * 0.68],
        [bX * 0.56, b0 + bH * 0.82],
        [bX * 0.84, b0 + bH * 0.82],
        [bX * 0.72, b0 + bH],
        [0, b0 + bH]
    ];
    const bitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bitPts, L.bitDepth, 0.0038 * S, { axis: 'z', bevelSegments: 2 }));
    animGroup.add(markNamedPart(makeMesh('key_warded_bit', bitGeo, matIron)));
    bitGeo.dispose();

    const bitTrimPts = [
        [L.rShaft * 0.65, b0 + bH * 0.08],
        [bX * 0.48, b0 + bH * 0.08],
        [bX * 0.48, b0 + bH * 0.92],
        [L.rShaft * 0.65, b0 + bH * 0.92]
    ];
    const bitTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bitTrimPts, L.bitDepth + 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    animGroup.add(makeMesh('key_bit_armor_plate', bitTrimGeo, matTrim));
    bitTrimGeo.dispose();

    const bitGlowGeo = makeRoundedBox(0.010 * S, bH * 0.68, L.bitDepth + 0.013 * S, 0.003 * S, 1, 2.2);
    const bitGlow = makeMesh('key_bit_energy_bar', bitGlowGeo, matCore, false);
    bitGlow.position.set(bX * 0.34, b0 + bH * 0.50, 0);
    animGroup.add(bitGlow);
    bitGlowGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const [rIdx, ryFrac] of [0.18, 0.50, 0.82].entries()) {
        for (const [zTag, zSgn] of [['f', 1], ['b', -1]]) {
            const riv = makeMesh(`key_bit_rivet_${rIdx + 1}_${zTag}`, rivetGeo, matBrass);
            riv.position.set(bX * 0.24, b0 + bH * ryFrac, zSgn * (L.bitDepth * 0.5 + 0.0045 * S));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const spurPts = [
        [0, b0 + bH * 0.28],
        [-0.044 * S, b0 + bH * 0.40],
        [-0.052 * S, b0 + bH * 0.58],
        [-0.032 * S, b0 + bH * 0.72],
        [0, b0 + bH * 0.76]
    ];
    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spurPts, L.bitDepth * 0.85, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    animGroup.add(makeMesh('key_bit_counter_spur', spurGeo, matTrim));
    spurGeo.dispose();

    // 4. Slayer Seal Guard Collar + Front/Back Rune Medallion Decals
    const gw = L.collarW * 0.5;
    const gh = L.collarH * 0.5;
    const guardPts = [
        [-gw * 0.72, -gh],
        [gw * 0.72, -gh],
        [gw, -gh * 0.42],
        [gw, gh * 0.42],
        [gw * 0.72, gh],
        [-gw * 0.72, gh],
        [-gw, gh * 0.42],
        [-gw, -gh * 0.42]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.collarD, 0.005 * S, { axis: 'z', bevelSegments: 2 }));
    const guardMesh = markNamedPart(makeMesh('key_guard_collar', guardGeo, matTrim));
    guardMesh.position.set(0, L.collarY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const wingPts = [
        [0, -0.020 * S],
        [0.044 * S, -0.012 * S],
        [0.054 * S, 0.008 * S],
        [0.032 * S, 0.024 * S],
        [0, 0.022 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, L.collarD * 0.62, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
    for (const [wTag, wSgn] of [['l', 1], ['r', -1]]) {
        const wing = makeMesh(`key_guard_wing_${wTag}`, wingGeo, matBrass);
        wing.position.set(wSgn * (gw - 0.010 * S), L.collarY + 0.002 * S, 0);
        if (wSgn < 0) wing.rotation.y = Math.PI;
        animGroup.add(wing);
    }
    wingGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.026 * S, 0.0042 * S, 8, 16);
    for (const [bTag, bSgn] of [['f', 1], ['b', -1]]) {
        const bezel = makeMesh(`key_sigil_bezel_${bTag}`, bezelGeo, matBrass);
        bezel.position.set(0, L.collarY, bSgn * (L.collarD * 0.5 + 0.0035 * S));
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    mountSurfaceDecal('key_sigil_decal_f', guardMesh, matSigilDecal, [0.046 * S, 0.046 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });
    mountSurfaceDecal('key_sigil_decal_b', guardMesh, matSigilDecal, [0.046 * S, 0.046 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // 5. Ornate Hollow Slayer Bow Frame + Brass Clasps & Inward Arcane Emitter Prongs
    const bw = L.bowHalfW;
    const bh = L.bowHalfH;
    const bowOuterPts = [
        [0, -bh],
        [bw * 0.64, -bh * 0.82],
        [bw, -bh * 0.22],
        [bw, bh * 0.34],
        [bw * 0.62, bh * 0.86],
        [0, bh],
        [-bw * 0.62, bh * 0.86],
        [-bw, bh * 0.34],
        [-bw, -bh * 0.22],
        [-bw * 0.64, -bh * 0.82]
    ];
    const bowInnerHole = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        bowInnerHole.push([Math.cos(ang) * L.rAperture, Math.sin(ang) * L.rAperture * 1.04]);
    }
    const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bowOuterPts, L.bowDepth, 0.0055 * S, {
        axis: 'z',
        holes: [bowInnerHole],
        bevelSegments: 2
    }));
    const bowMesh = markNamedPart(makeMesh('key_bow_frame', bowGeo, matIron));
    bowMesh.position.set(0, L.bowCenterY, 0);
    animGroup.add(bowMesh);
    bowGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.030 * S, L.bowDepth + 0.012 * S, 0.0045 * S, 2, 2.3));
    const prongGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.009 * S, 0],
        [0.006 * S, 0.018 * S],
        [0, 0.028 * S]
    ], 6));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const clasp = makeMesh(`key_bow_clasp_${i + 1}`, claspGeo, matBrass);
        clasp.position.set(c * bw * 0.82, L.bowCenterY + s * bh * 0.82, 0);
        clasp.rotation.z = ang - Math.PI * 0.25;
        animGroup.add(clasp);

        const prong = makeMesh(`key_bow_emitter_prong_${i + 1}`, prongGeo, matBrass);
        prong.position.set(c * (L.rAperture + 0.006 * S), L.bowCenterY + s * (L.rAperture + 0.006 * S), 0);
        prong.rotation.z = ang + Math.PI * 0.5;
        animGroup.add(prong);
    }
    claspGeo.dispose();
    prongGeo.dispose();

    // 6. Articulated Levitating Purple Slayer Core Crystal (`core_pivot`)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bowCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 1.2 }
    });
    const coreRawGeo = makeLatheProfile([
        [0, -0.042 * S],
        [0.024 * S, -0.010 * S],
        [0.028 * S, 0.006 * S],
        [0.020 * S, 0.024 * S],
        [0, 0.044 * S]
    ], 6);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(coreRawGeo, true));
    const coreMesh = markNamedPart(makeMesh('key_slayer_core_crystal', coreGeo, matCore, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const shardRawGeo = makeLatheProfile([
        [0, -0.012 * S],
        [0.0065 * S, 0],
        [0, 0.014 * S]
    ], 5);
    const shardGeo = makeFaceted(shardRawGeo, true);
    for (const [sTag, sSgn] of [['l', 1], ['r', -1]]) {
        const shard = makeMesh(`key_core_shard_${sTag}`, shardGeo, matCore, false);
        shard.position.set(sSgn * 0.036 * S, sSgn * 0.008 * S, 0);
        shard.rotation.z = -sSgn * 0.22;
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // 7. Structure Knob 1: Swept Slayer Crown Horns + Top Crest Spike + Orbiting Rune Halo Ring
    if (hasCrownHorns) {
        for (const [hTag, hSgn] of [['l', 1], ['r', -1]]) {
            const hornPts = [
                [hSgn * bw * 0.68, L.bowCenterY + bh * 0.56, 0],
                [hSgn * bw * 1.12, L.bowCenterY + bh * 0.78, -0.006 * S],
                [hSgn * bw * 1.32, L.bowCenterY + bh * 1.18, 0.004 * S],
                [hSgn * bw * 1.18, L.bowCenterY + bh * 1.46, 0.012 * S]
            ];
            const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                hornPts,
                [0.019 * S, 0.015 * S, 0.009 * S, 0.0025 * S],
                12,
                6,
                { profile: 'round' }
            ));
            animGroup.add(markNamedPart(makeMesh(`key_crown_horn_${hTag}`, hornGeo, matIron)));
            hornGeo.dispose();

            const hCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, -0.010 * S],
                [0.023 * S, -0.008 * S],
                [0.021 * S, 0.010 * S],
                [0, 0.012 * S]
            ], 8));
            const hCollar = makeMesh(`key_horn_collar_${hTag}`, hCollarGeo, matBrass);
            hCollar.position.set(hSgn * bw * 0.78, L.bowCenterY + bh * 0.62, 0);
            hCollar.rotation.z = -hSgn * 0.92;
            animGroup.add(hCollar);
            hCollarGeo.dispose();
        }

        const crestPts = [
            [-0.020 * S, L.bowCenterY + bh - 0.012 * S],
            [0.020 * S, L.bowCenterY + bh - 0.012 * S],
            [0.014 * S, L.bowCenterY + bh + 0.022 * S],
            [0, L.bowCenterY + bh + 0.064 * S],
            [-0.014 * S, L.bowCenterY + bh + 0.022 * S]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.018 * S, 0.0035 * S, { axis: 'z', bevelSegments: 2 }));
        animGroup.add(markNamedPart(makeMesh('key_crown_crest_spike', crestGeo, matTrim)));
        crestGeo.dispose();

        const crestCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.032 * S, 0.004 * S, 2, 2.3));
        const crestCollar = makeMesh('key_crown_crest_collar', crestCollarGeo, matBrass);
        crestCollar.position.set(0, L.bowCenterY + bh - 0.002 * S, 0);
        animGroup.add(crestCollar);
        crestCollarGeo.dispose();

        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bowCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const rHaloMid = (L.rHaloInner + L.rHaloOuter) * 0.5;
        const rHaloTube = (L.rHaloOuter - L.rHaloInner) * 0.5;
        const haloGeo = new THREE.TorusGeometry(rHaloMid, rHaloTube, 8, 28);
        const haloMesh = markNamedPart(makeMesh('key_orbit_rune_ring', haloGeo, matHaloRing, false));
        haloMesh.rotation.x = Math.PI * 0.5;
        haloMesh.userData.allowFloat = true;
        ringPivot.add(haloMesh);
        haloGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0), true));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const node = makeMesh(`key_halo_rune_node_${i + 1}`, nodeGeo, matCore, false);
            node.position.set(Math.cos(ang) * rHaloMid, 0, Math.sin(ang) * rHaloMid);
            node.userData.allowFloat = true;
            ringPivot.add(node);
        }
        nodeGeo.dispose();
    }

    // 8. Structure Knob 2: Side Brass Ring + Skinned Purple Slayer Seal Tassel
    if (hasSealTassel) {
        const lugRingGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 8, 12);
        const lugRing = makeMesh('key_tassel_anchor_ring', lugRingGeo, matBrass);
        lugRing.position.set(L.tasselX + 0.004 * S, L.tasselY + 0.006 * S, 0);
        animGroup.add(lugRing);
        lugRingGeo.dispose();

        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [L.tasselX, L.tasselY, 0], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        });
        const tasselPts = [
            [0, 0, 0],
            [-0.012 * S, -0.044 * S, 0.004 * S],
            [-0.020 * S, -0.092 * S, 0.008 * S],
            [-0.024 * S, -0.136 * S, 0.010 * S]
        ];
        const tasselRig = makeSkinnedTube(
            'key_seal_tassel_ribbon',
            tasselPts,
            [0.010 * S, 0.013 * S, 0.016 * S, 0.011 * S],
            matGrip,
            {
                boneCount: 3,
                bonePrefix: 'tassel',
                parent: tasselPivot,
                profile: 'ribbon',
                aspect: 0.34,
                normalHint: [0, 0, 1],
                tubularSeg: 14,
                radialSeg: 6
            }
        );
        for (const b of tasselRig.bones) {
            registerJoint(b, {
                role: 'cloth_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-22, 22], z: [-22, 22] }
            });
        }

        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S],
            [0.009 * S, -0.010 * S],
            [0.011 * S, 0.004 * S],
            [0, 0.006 * S]
        ], 8));
        const ferrule = makeMesh('key_tassel_ferrule', ferruleGeo, matBrass);
        ferrule.position.set(0, -0.004 * S, 0);
        tasselRig.bones[0].add(ferrule);
        ferruleGeo.dispose();

        const weightGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.022 * S],
            [0.011 * S, -0.010 * S],
            [0.008 * S, 0.004 * S],
            [0, 0.006 * S]
        ], 6));
        const weight = makeMesh('key_tassel_weight', weightGeo, matBrass);
        weight.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(weight);
        weightGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.collarY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_key_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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