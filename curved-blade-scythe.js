// Asset: curved_blade_scythe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'curved_blade_scythe',
    name: 'Curved Blade Scythe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'scythe', 'polearm', 'curved_blade', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.52, min: 1.24, max: 1.76, step: 0.08 },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.68, min: 0.52, max: 0.84, step: 0.08 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crescent Reaper', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.52, bladeSpan: 0.68, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Harvester Scythe', values: { rarity: 'rare', accentColor: '', shaftLength: 1.24, bladeSpan: 0.52, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Executioner', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.76, bladeSpan: 0.84, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Soulfire Night Scythe', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.56, bladeSpan: 0.72, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Crescent Glaive', values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 1.40, bladeSpan: 0.78, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'reaper_hood_cloak', 'soul_lantern_pickup', 'cursed_grave_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.24, 1.76, 1.52);
    const bladeSpan = clamp(options.bladeSpan, 0.52, 0.84, 0.68);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeSpan, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', guard: '#8E99A8', core: '#2E3440', wood: '#6E4B2E', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#B8C4D8', guard: '#6A568C', core: '#232633', wood: '#4D3B4B', grip: '#3A2838', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#2B303A', wood: '#5C3A21', grip: '#4A2C1A', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = shaftLength * S;
    const headY = totalLen * 0.56;
    const shaftBotY = -totalLen * 0.44;
    const span = bladeSpan * S;

    const L = strictLayout({
        S,
        totalLen,
        headY,
        shaftBotY,
        bladeSpan: span,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        rShaft: 0.023 * S,
        upperWrapY: headY * 0.48,
        upperWrapLen: 0.20 * S,
        bladeThickX: 0.036 * S,
        spineThickX: 0.054 * S,
        bolsterThickX: 0.072 * S,
        rRivet: 0.012 * S
    });

    const matBlade = makeMat('mat_scythe_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_scythe_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_scythe_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_scythe_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_scythe_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_scythe_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_scythe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scythe_blade) matByName.mat_scythe_blade.color.set(p.blade);
        if (matByName.mat_scythe_guard) matByName.mat_scythe_guard.color.set(p.guard);
        if (matByName.mat_scythe_wood) matByName.mat_scythe_wood.color.set(p.wood);
        if (matByName.mat_scythe_tassel) matByName.mat_scythe_tassel.color.set(p.tassel);
        if (matByName.mat_scythe_gem) {
            matByName.mat_scythe_gem.color.set(g);
            setDayEmissive(matByName.mat_scythe_gem, g, 0.35);
            setNightEmissive(matByName.mat_scythe_gem, g, 1.50);
        }
    });

    // 1. Primary Ergonomic Grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'scythe_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted S-Curved Wooden Polearm Shaft (upper & lower sections)
    const upperShaftGeo = makeTaperedTube([
        [0, gripRes.topY - 0.02 * S, 0],
        [0, L.upperWrapY, 0.008 * S],
        [0, L.headY * 0.78, -0.028 * S],
        [0, L.headY - 0.01 * S, -0.016 * S]
    ], [L.rShaft, L.rShaft * 1.04, L.rShaft * 1.12, L.rShaft * 1.24], 18, 12);
    animGroup.add(markNamedPart(makeMesh('scythe_shaft_upper', upperShaftGeo, matWood)));
    upperShaftGeo.dispose();

    const lowerShaftGeo = makeTaperedTube([
        [0, gripRes.pommelBottomY + 0.02 * S, 0],
        [0, L.shaftBotY * 0.56, -0.014 * S],
        [0, L.shaftBotY + 0.08 * S, 0.008 * S]
    ], [L.rShaft, L.rShaft * 0.96, L.rShaft * 0.90], 14, 12);
    animGroup.add(markNamedPart(makeMesh('scythe_shaft_lower', lowerShaftGeo, matWood)));
    lowerShaftGeo.dispose();

    // Secondary Offhand Grip Wrap & Ferrule Collars
    const wrapGeo = wrapRibbonOnSurface(L.rShaft * 1.05, -L.upperWrapLen * 0.5, L.upperWrapLen * 0.5, {
        turns: 6, samples: 48, thickness: 0.006 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap'
    });
    const offhandWrap = markNamedPart(makeMesh('scythe_offhand_wrap', wrapGeo, matGrip));
    offhandWrap.position.set(0, L.upperWrapY, 0.008 * S);
    animGroup.add(offhandWrap);
    wrapGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rShaft * 1.26, -0.016 * S], [L.rShaft * 1.38, 0],
        [L.rShaft * 1.26, 0.016 * S], [0, 0.016 * S]
    ], 14));
    for (const [idx, yOff] of [-L.upperWrapLen * 0.52, L.upperWrapLen * 0.52].entries()) {
        const fer = makeMesh(`offhand_collar_${idx === 0 ? 'bot' : 'top'}`, ferruleGeo, matGuard);
        fer.position.set(0, L.upperWrapY + yOff, 0.008 * S);
        animGroup.add(fer);
    }
    const midBand = makeMesh('shaft_mid_band', ferruleGeo, matGuard);
    midBand.position.set(0, L.shaftBotY * 0.56, -0.014 * S);
    animGroup.add(midBand);
    ferruleGeo.dispose();

    // Heavy Sculpted Butt-Cap & Counterweight Spike
    const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.06 * S], [L.rShaft * 1.32, 0.06 * S], [L.rShaft * 1.48, 0.025 * S],
        [L.rShaft * 1.24, -0.02 * S], [L.rShaft * 1.56, -0.055 * S],
        [L.rShaft * 0.92, -0.105 * S], [0, -0.165 * S]
    ], 14));
    const buttCap = markNamedPart(makeMesh('scythe_butt_cap', buttCapGeo, matGuard));
    buttCap.position.set(0, L.shaftBotY + 0.08 * S, 0.008 * S);
    animGroup.add(buttCap);
    buttCapGeo.dispose();

    const pommelTipY = L.shaftBotY + 0.08 * S - 0.165 * S;

    // 3. Heavy Flared Neck Collar, Cheek Bolster & Crown Finial
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.095 * S], [L.rShaft * 1.38, -0.095 * S], [L.rShaft * 1.62, -0.055 * S],
        [L.rShaft * 1.42, -0.015 * S], [L.rShaft * 1.78, 0.025 * S],
        [L.rShaft * 1.52, 0.055 * S], [0, 0.055 * S]
    ], 14));
    const neckCollar = markNamedPart(makeMesh('scythe_neck_collar', neckCollarGeo, matGuard));
    neckCollar.position.set(0, L.headY - 0.045 * S, -0.016 * S);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX, 0.145 * S, 0.165 * S, 0.018 * S, 2, 2.5));
    const bolsterMesh = markNamedPart(makeMesh('scythe_cheek_bolster', bolsterGeo, matCore));
    bolsterMesh.position.set(0, L.headY + 0.03 * S, -0.005 * S);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.042 * S, 0.025 * S], [0.022 * S, 0.065 * S],
        [0.012 * S, 0.115 * S], [0, 0.165 * S]
    ], 12));
    const crownMesh = markNamedPart(makeMesh('scythe_crown_finial', crownGeo, matGuard));
    crownMesh.position.set(0, L.headY + 0.092 * S, -0.016 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    // 4. Sweeping Curved Crescent Blade + Reinforced Dark Spine + Rear Counter-Spur
    const B = L.bladeSpan;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.06 * S, -0.02 * S],
        [-0.05 * S, 0.08 * S],
        [0.06 * B, 0.24 * B],
        [0.32 * B, 0.30 * B],
        [0.62 * B, 0.24 * B],
        [0.86 * B, 0.08 * B],
        [1.00 * B, -0.22 * B],
        [0.82 * B, -0.06 * B],
        [0.58 * B, 0.05 * B],
        [0.30 * B, 0.09 * B],
        [0.12 * B, 0.05 * B],
        [0.05 * B, -0.05 * S]
    ], L.bladeThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('scythe_curved_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.headY + 0.02 * S, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.06 * S, 0.06 * S],
        [0.06 * B, 0.258 * B],
        [0.32 * B, 0.320 * B],
        [0.62 * B, 0.260 * B],
        [0.81 * B, 0.132 * B],
        [0.72 * B, 0.128 * B],
        [0.56 * B, 0.185 * B],
        [0.30 * B, 0.225 * B],
        [0.08 * B, 0.175 * B],
        [-0.04 * S, 0.01 * S]
    ], L.spineThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = markNamedPart(makeMesh('scythe_blade_spine', spineGeo, matCore));
    spineMesh.position.set(0, L.headY + 0.02 * S, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.02 * S, 0.095 * S],
        [-0.14 * S, 0.125 * S],
        [-0.25 * S, 0.055 * S],
        [-0.14 * S, 0.020 * S],
        [-0.02 * S, -0.015 * S]
    ], L.bladeThickX * 1.15, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const spurMesh = markNamedPart(makeMesh('scythe_back_spur', spurGeo, matGuard));
    spurMesh.position.set(0, L.headY + 0.02 * S, 0);
    animGroup.add(spurMesh);
    spurGeo.dispose();

    // Brass Spine Clasps & Glowing Inlaid Blade Runes
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX + 0.014 * S, 0.058 * S, 0.036 * S, 0.008 * S, 2, 2.4));
    const claspSpecs = [
        { u: 0.14 * B, v: 0.228 * B, rx: -0.45 },
        { u: 0.36 * B, v: 0.278 * B, rx: 0.08 },
        { u: 0.58 * B, v: 0.232 * B, rx: 0.42 }
    ];
    for (const [i, c] of claspSpecs.entries()) {
        const clasp = makeMesh(`spine_clasp_${i}`, claspGeo, matGuard);
        clasp.position.set(0, L.headY + 0.02 * S + c.v, c.u);
        clasp.rotation.x = c.rx;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    if (roleProfile.enableEnergyCore) {
        const runeGeo = makeRoundedBox(L.bladeThickX + 0.014 * S, 0.026 * S, 0.052 * S, 0.006 * S, 1, 2.3);
        const runeSpecs = [
            { u: 0.22 * B, v: 0.158 * B, rx: -0.18 },
            { u: 0.44 * B, v: 0.165 * B, rx: 0.18 },
            { u: 0.64 * B, v: 0.115 * B, rx: 0.52 }
        ];
        for (const [i, r] of runeSpecs.entries()) {
            const rune = makeMesh(`blade_rune_${i}`, runeGeo, matGem, false);
            rune.position.set(0, L.headY + 0.02 * S + r.v, r.u);
            rune.rotation.x = r.rx;
            animGroup.add(rune);
        }
        runeGeo.dispose();
    }

    // Oversized Cheek Rivets & Dual-Sided Bolster Crest Decal
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [iy, dy] of [-0.042 * S, 0.042 * S].entries()) {
            for (const [iz, dz] of [-0.048 * S, 0.048 * S].entries()) {
                const riv = makeMesh(`cheek_rivet_${sx > 0 ? 'l' : 'r'}_${iy}_${iz}`, rivetGeo, matGuard);
                riv.position.set(sx * (L.bolsterThickX * 0.48), L.headY + 0.03 * S + dy, -0.005 * S + dz);
                animGroup.add(riv);
            }
        }
    }
    rivetGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_scythe_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.52, h * 0.5, w * 0.28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.62, h * 0.46, w * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('cheek_sigil_l', bolsterMesh, sigilMat, [0.088 * S, 0.088 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('cheek_sigil_r', bolsterMesh, sigilMat, [0.088 * S, 0.088 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 5. Soul Crystal Energy Core under Blade Heel (core_pivot)
    const cradleGeo = makeTaperedTube([
        [0, L.headY - 0.03 * S, 0.01 * S],
        [0, L.headY - 0.055 * S, 0.095 * S],
        [0, L.headY - 0.145 * S, 0.075 * S],
        [0, L.headY - 0.115 * S, -0.015 * S]
    ], [0.012 * S, 0.014 * S, 0.013 * S, 0.011 * S], 16, 10);
    animGroup.add(markNamedPart(makeMesh('soul_cradle_arch', cradleGeo, matGuard)));
    cradleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY - 0.092 * S, 0.058 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('scythe_soul_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const haloGeo = new THREE.TorusGeometry(0.048 * S, 0.006 * S, 6, 16);
    const haloRing = makeMesh('scythe_soul_ring', haloGeo, matGuard);
    haloRing.rotation.x = Math.PI * 0.35;
    corePivot.add(haloRing);
    haloGeo.dispose();

    // 6. Optional Skinned Pommel Tassel
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('scythe_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, pommelTipY - 0.012 * S, 0.008 * S);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelTipY - 0.018 * S, 0.008 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('scythe_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.072 * S, -0.010 * S],
            [0.014 * S, -0.148 * S, -0.018 * S]
        ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 7. Standard Hardware Sockets & Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.upperWrapY, 0.008 * S], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY + 0.02 * S - 0.22 * B, 1.00 * B], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_scythe_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_scythe_blade',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headY + 0.04 * S, B * 0.42],
        halfExtents: [L.spineThickX * 0.85, B * 0.28, B * 0.56],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}