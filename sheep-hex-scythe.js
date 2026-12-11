// Asset: sheep_hex_scythe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi two-handed polymorphed sheep-totem hex scythe with curled ram horns,
// wool fleece collar, rotating hex-rune halo, faceted energy crystal, and skinned pommel tassel.

export const meta = {
    id: 'sheep_hex_scythe',
    name: 'Sheep Hex Scythe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'scythe', 'sheep', 'hex', 'magic', 'fantasy', 'mage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.76, step: 0.04 },
        shaftLength: { type: 'number', group: 'proportion', default: 1.52, min: 1.34, max: 1.72, step: 0.06 },
        hasHexHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Polymorph Hex Scythe', values: { rarity: 'epic', accentColor: '', bladeSpan: 0.62, shaftLength: 1.52, hasHexHalo: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Crook', values: { rarity: 'rare', accentColor: '', bladeSpan: 0.48, shaftLength: 1.34, hasHexHalo: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Arch-Shepherd Reaper', values: { rarity: 'legendary', accentColor: '', bladeSpan: 0.76, shaftLength: 1.72, hasHexHalo: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cursed Eclipse Hex', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeSpan: 0.66, shaftLength: 1.56, hasHexHalo: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Ram Cleaver', values: { rarity: 'legendary', accentColor: '#00E5FF', bladeSpan: 0.72, shaftLength: 1.44, hasHexHalo: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wool_witch_staff', 'ram_horn_buckler', 'polymorph_sheep_pet', 'hex_rune_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeSpan = clamp(options.bladeSpan, 0.48, 0.76, 0.62);
    const shaftLength = clamp(options.shaftLength, 1.34, 1.72, 1.52);
    const hasHexHalo = options.hasHexHalo !== undefined ? Boolean(options.hasHexHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeSpan, shaftLength, hasHexHalo, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#BCC9D8', brass: '#B89A64', core: '#2E3440', shaft: '#7C5333', grip: '#4A3122', fleece: '#F6F0E4', horn: '#D9C5A0', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { blade: '#C2CEDE', brass: '#D4A24C', core: '#2A2538', shaft: '#5E3B4B', grip: '#3A2634', fleece: '#FFF6E5', horn: '#E2CCA4', tassel: '#9B4DCA', glow: '#D946EF' },
        legendary: { blade: '#DCE4EC', brass: '#E2B254', core: '#262A34', shaft: '#6E4726', grip: '#4D2F1C', fleece: '#FFF9EE', horn: '#EAD6B2', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const upperLen = shaftLength * 0.58 * S;
    const lowerLen = shaftLength * 0.42 * S;
    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        upperLen,
        lowerLen,
        headY: upperLen,
        pommelY: -lowerLen,
        gripLen: 0.25 * S,
        rGrip: 0.024 * S,
        rShaft: 0.021 * S,
        bladeSpanS: bladeSpan * S,
        bladeThickX: 0.044 * S,
        headThickX: 0.092 * S,
        offhandY: -0.32 * S,
        hasHexHalo
    });

    const matBlade = makeMat('mat_scythe_blade', 'metal_hardware', { color: pal.blade, roughness: 0.23, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_scythe_brass', 'metal_hardware', { color: pal.brass, roughness: 0.27, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_scythe_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matShaft = makeMat('mat_scythe_shaft', 'wood_natural', { color: pal.shaft, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_scythe_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matFleece = makeMat('mat_scythe_fleece', 'cloth_accent', { color: pal.fleece, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold' });
    const matHorn = makeMat('mat_scythe_horn', 'organic_skin', { color: pal.horn, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone' });
    const matTassel = makeMat('mat_scythe_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_scythe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scythe_blade) matByName.mat_scythe_blade.color.set(p.blade);
        if (matByName.mat_scythe_brass) matByName.mat_scythe_brass.color.set(p.brass);
        if (matByName.mat_scythe_core) matByName.mat_scythe_core.color.set(p.core);
        if (matByName.mat_scythe_shaft) matByName.mat_scythe_shaft.color.set(p.shaft);
        if (matByName.mat_scythe_fleece) matByName.mat_scythe_fleece.color.set(p.fleece);
        if (matByName.mat_scythe_tassel) matByName.mat_scythe_tassel.color.set(p.tassel);
        if (matByName.mat_scythe_gem) {
            matByName.mat_scythe_gem.color.set(g);
            setDayEmissive(matByName.mat_scythe_gem, g, 0.38);
            setNightEmissive(matByName.mat_scythe_gem, g, 1.48);
        }
    });

    // 1. Primary sculpted ergonomic grip strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'scythe_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted darkwood shepherd's shaft (lower + upper segments + offhand leather wrap + cloven hoof pommel)
    const lowerShaftGeo = makeLatheProfile([
        [0, L.pommelY + 0.055 * S],
        [L.rShaft * 1.18, L.pommelY + 0.055 * S],
        [L.rShaft * 0.96, L.pommelY + 0.14 * S],
        [L.rShaft * 1.05, L.offhandY],
        [L.rShaft * 0.98, gripRes.pommelBottomY + 0.02 * S],
        [0, gripRes.pommelBottomY + 0.02 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('scythe_shaft_lower', lowerShaftGeo, matShaft)));
    lowerShaftGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.04, L.offhandY - 0.085 * S, L.offhandY + 0.085 * S, {
        turns: 5, samples: 36, thickness: 0.005 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('scythe_offhand_wrap', offhandWrapGeo, matGrip));
    offhandWrapGeo.dispose();

    const upperCurvePts = [
        [0, gripRes.topY - 0.02 * S, 0],
        [0, gripRes.topY + (L.headY - gripRes.topY) * 0.36, -0.018 * S],
        [0, gripRes.topY + (L.headY - gripRes.topY) * 0.72, -0.028 * S],
        [0, L.headY - 0.04 * S, -0.008 * S],
        [0, L.headY + 0.02 * S, 0.006 * S]
    ];
    const upperShaftGeo = makeTaperedTube(upperCurvePts, [
        L.rShaft * 1.06, L.rShaft * 1.02, L.rShaft * 1.14, L.rShaft * 1.38, L.rShaft * 1.52
    ], 18, 12, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('scythe_shaft_upper', upperShaftGeo, matShaft)));
    upperShaftGeo.dispose();

    for (const [idx, cy] of [L.offhandY + 0.095 * S, L.offhandY - 0.095 * S, gripRes.topY + (L.headY - gripRes.topY) * 0.45].entries()) {
        const zOff = idx === 2 ? -0.021 * S : 0;
        const bandGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rShaft * 1.30, -0.016 * S], [L.rShaft * 1.38, 0],
            [L.rShaft * 1.30, 0.016 * S], [0, 0.016 * S]
        ], 12);
        const band = makeMesh(`scythe_shaft_band_${idx}`, bandGeo, matBrass);
        band.position.set(0, cy, zOff);
        animGroup.add(band);
        bandGeo.dispose();
    }

    // Cloven hoof pommel counterweight
    const pommelFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.pommelY + 0.012 * S], [L.rShaft * 1.62, L.pommelY + 0.020 * S],
        [L.rShaft * 1.46, L.pommelY + 0.068 * S], [0, L.pommelY + 0.072 * S]
    ], 12), 0.12);
    animGroup.add(markNamedPart(makeMesh('scythe_pommel_ferrule', pommelFerruleGeo, matBrass)));
    pommelFerruleGeo.dispose();

    for (const sx of [-1, 1]) {
        const hoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.048 * S, 0.008 * S, 2, 2.4, 0.78), 0.10);
        const hoof = makeMesh(`scythe_pommel_hoof_${sx > 0 ? 'l' : 'r'}`, hoofGeo, matCore);
        hoof.position.set(sx * 0.014 * S, L.pommelY - 0.008 * S, 0.004 * S);
        hoof.rotation.z = sx * 0.12;
        animGroup.add(hoof);
        hoofGeo.dispose();
    }

    // 3. Oversized Sheep-Totem Collar, Fluffy Wool Fleece Ruff & Curled Ram Horns
    const headGroup = markNamedPart(makeGroup('scythe_head_assembly'));
    animGroup.add(headGroup);

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.05, 0.115 * S, 0.135 * S, 0.020 * S, 2, 2.5, 1.15), 0.14);
    const collarMesh = makeMesh('scythe_hex_collar', collarGeo, matCore);
    collarMesh.position.set(0, L.headY + 0.032 * S, 0.010 * S);
    headGroup.add(collarMesh);
    collarGeo.dispose();

    // Fluffy wool fleece cloud puffs wrapping the lower collar
    const fleeceOffsets = [
        [0, -0.032, 0.056, 0.044, 1.15, 0.90, 0.95],
        [0, -0.030, -0.054, 0.042, 1.12, 0.88, 0.95],
        [0.048, -0.028, 0.028, 0.042, 0.95, 0.92, 1.05],
        [-0.048, -0.028, 0.028, 0.042, 0.95, 0.92, 1.05],
        [0.046, -0.028, -0.030, 0.040, 0.95, 0.90, 1.02],
        [-0.046, -0.028, -0.030, 0.040, 0.95, 0.90, 1.02]
    ];
    for (const [idx, fp] of fleeceOffsets.entries()) {
        const puffGeo = makeSmoothBlob(fp[3] * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: fp[4], scaleY: fp[5], scaleZ: fp[6], seed: 17 + idx * 13 });
        const puff = makeMesh(`scythe_fleece_puff_${idx}`, puffGeo, matFleece);
        puff.position.set(fp[0] * S, L.headY + fp[1] * S, fp[2] * S);
        headGroup.add(puff);
        puffGeo.dispose();
    }

    // Stylized chibi ram-totem brow + snout crest
    const skullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, 0.112 * S, 0.022 * S, 2, 2.5, 0.84), 0.12);
    const skullMesh = markNamedPart(makeMesh('scythe_ram_skull', skullGeo, matFleece));
    skullMesh.position.set(0, L.headY + 0.088 * S, 0.032 * S);
    skullMesh.rotation.x = 0.16;
    headGroup.add(skullMesh);
    skullGeo.dispose();

    const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.050 * S, 0.068 * S, 0.016 * S, 2, 2.4, 0.80), 0.10);
    const snoutMesh = makeMesh('scythe_ram_snout', snoutGeo, matHorn);
    snoutMesh.position.set(0, L.headY + 0.068 * S, 0.086 * S);
    snoutMesh.rotation.x = 0.28;
    headGroup.add(snoutMesh);
    snoutGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.013 * S, 8, 8);
    for (const sx of [-1, 1]) {
        const eye = makeMesh(`scythe_ram_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matGem, false);
        eye.position.set(sx * 0.036 * S, L.headY + 0.092 * S, 0.072 * S);
        headGroup.add(eye);

        // Curled spiral ram horn sweeping outward (+-X), back, down, and forward
        const hornPts = [
            [sx * 0.034 * S, L.headY + 0.118 * S, 0.020 * S],
            [sx * 0.095 * S, L.headY + 0.148 * S, -0.018 * S],
            [sx * 0.142 * S, L.headY + 0.102 * S, -0.052 * S],
            [sx * 0.146 * S, L.headY + 0.034 * S, -0.026 * S],
            [sx * 0.122 * S, L.headY + 0.016 * S, 0.028 * S],
            [sx * 0.104 * S, L.headY + 0.048 * S, 0.056 * S]
        ];
        const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [
            0.031 * S, 0.028 * S, 0.023 * S, 0.018 * S, 0.012 * S, 0.005 * S
        ], 20, 10, { profile: 'round', capEnds: true }), 0.12);
        headGroup.add(markNamedPart(makeMesh(`scythe_ram_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matHorn)));
        hornGeo.dispose();

        const hornBandGeo = new THREE.TorusGeometry(0.028 * S, 0.006 * S, 6, 12);
        const hornBand = makeMesh(`scythe_horn_band_${sx > 0 ? 'l' : 'r'}`, hornBandGeo, matBrass);
        hornBand.position.set(sx * 0.052 * S, L.headY + 0.128 * S, 0.008 * S);
        hornBand.rotation.set(0.35, sx * 0.85, 0);
        headGroup.add(hornBand);
        hornBandGeo.dispose();
    }
    eyeGeo.dispose();

    // Asymmetric brass shepherd's bell on the +X collar flank
    const bellLoopGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 10);
    const bellLoop = makeMesh('scythe_bell_loop', bellLoopGeo, matBrass);
    bellLoop.position.set(0.064 * S, L.headY - 0.012 * S, 0.038 * S);
    bellLoop.rotation.y = Math.PI * 0.5;
    headGroup.add(bellLoop);
    bellLoopGeo.dispose();

    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.052 * S], [0.028 * S, -0.052 * S], [0.025 * S, -0.022 * S],
        [0.016 * S, 0], [0, 0.006 * S]
    ], 12), 0.14);
    const bellMesh = markNamedPart(makeMesh('scythe_shepherd_bell', bellGeo, matBrass));
    bellMesh.position.set(0.068 * S, L.headY - 0.022 * S, 0.040 * S);
    bellMesh.rotation.z = 0.14;
    headGroup.add(bellMesh);
    bellGeo.dispose();

    // 4. Curved Crescent Hex Scythe Blade (+Z cutting edge, spine thickness along X)
    const bs = L.bladeSpanS;
    const bladePts = [
        [0.02 * S, 0.045 * S],
        [bs * 0.24, 0.135 * S],
        [bs * 0.52, 0.172 * S],
        [bs * 0.78, 0.132 * S],
        [bs * 0.96, 0.012 * S],
        [bs * 1.00, -0.145 * S],
        [bs * 0.82, -0.048 * S],
        [bs * 0.58, 0.022 * S],
        [bs * 0.34, 0.018 * S],
        [bs * 0.16, -0.028 * S],
        [0.02 * S, -0.022 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('scythe_crescent_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.headY + 0.088 * S, 0.012 * S);
    headGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Heavy brass dorsal spine clamp + rear counter-spike (-Z balance)
    const spineClampPts = [
        [-0.04 * S, 0.032 * S],
        [bs * 0.20, 0.148 * S],
        [bs * 0.44, 0.178 * S],
        [bs * 0.40, 0.125 * S],
        [bs * 0.18, 0.088 * S],
        [-0.05 * S, -0.016 * S]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spineClampPts, L.bladeThickX * 1.42, 0.009 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.15);
    const spineMesh = markNamedPart(makeMesh('scythe_brass_spine', spineGeo, matBrass));
    spineMesh.position.set(0, L.headY + 0.088 * S, 0.012 * S);
    headGroup.add(spineMesh);
    spineGeo.dispose();

    const counterSpikePts = [
        [-0.02 * S, 0.046 * S],
        [-0.145 * S, 0.082 * S],
        [-0.175 * S, 0.018 * S],
        [-0.105 * S, -0.028 * S],
        [-0.02 * S, -0.018 * S]
    ];
    const counterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(counterSpikePts, L.bladeThickX * 1.15, 0.008 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
    }), 0.14);
    const counterMesh = markNamedPart(makeMesh('scythe_rear_counterspike', counterGeo, matCore));
    counterMesh.position.set(0, L.headY + 0.086 * S, 0.012 * S);
    headGroup.add(counterMesh);
    counterGeo.dispose();

    // Oversized domed brass rivets on both +-X faces of the spine clamp
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const rivetPos = [
        [0.09 * S, 0.172 * S],
        [bs * 0.30, 0.228 * S],
        [-0.085 * S, 0.118 * S]
    ];
    for (const [rIdx, rp] of rivetPos.entries()) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`scythe_rivet_${rIdx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.bladeThickX * 0.72), L.headY + rp[1], rp[0]);
            headGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 256px circular sheep-polymorph hex sigil decal mounted on both +X and -X blade cheeks
    const sigilMat = makeCanvasDecal('mat_scythe_hex_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * w * 0.38;
            const py = cy + Math.sin(a) * h * 0.38;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.14, 0, Math.PI * 2);
        ctx2d.arc(cx - w * 0.11, cy - h * 0.07, w * 0.08, 0, Math.PI * 2);
        ctx2d.arc(cx + w * 0.11, cy - h * 0.07, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.25, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });

    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`scythe_sigil_${face === '+x' ? 'l' : 'r'}`, bladeMesh, sigilMat, [0.095 * S, 0.095 * S], {
            face, shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.055 * S], conformToSurface: 'auto', parent: headGroup
        });
    }

    // 5. Energy Core Pivot (core_pivot) with faceted hex crystal
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headGroup, [0, L.headY + 0.155 * S, 0.036 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.1 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    gemGeo.scale(0.86, 1.32, 0.86);
    corePivot.add(makeMesh('scythe_hex_crystal', gemGeo, matGem, false));
    gemGeo.dispose();

    // 6. Optional Structure: Counter-Rotating Hex Rune Halo (ring_1_pivot) + Blade Rune Gems + Skinned Wool Tassel
    if (L.hasHexHalo) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', headGroup, [0, L.headY + 0.155 * S, 0.036 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: -14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const outerHex = [];
        const innerHex = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            outerHex.push([Math.cos(a) * 0.118 * S, Math.sin(a) * 0.118 * S]);
            innerHex.push([Math.cos(a) * 0.088 * S, Math.sin(a) * 0.088 * S]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerHex, 0.018 * S, 0.004 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2, holes: [innerHex]
        }), 0.15);
        ringPivot.add(makeMesh('scythe_hex_halo_ring', haloGeo, matBrass));
        haloGeo.dispose();

        const nodeGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const nodeGem = makeMesh(`scythe_halo_gem_${i}`, nodeGemGeo, matGem, false);
            nodeGem.position.set(0, Math.sin(a) * 0.103 * S, Math.cos(a) * 0.103 * S);
            ringPivot.add(nodeGem);
        }
        nodeGemGeo.dispose();

        if (roleProfile.enableEnergyCore) {
            const runeGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
            for (const [idx, u] of [0.32, 0.56, 0.76].entries()) {
                const rune = makeMesh(`scythe_blade_rune_${idx}`, runeGeo, matGem, false);
                rune.position.set(0, L.headY + (0.195 - idx * 0.025) * S, bs * u);
                rune.scale.set(2.2, 0.9, 1.1);
                headGroup.add(rune);
            }
            runeGeo.dispose();
        }

        const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('scythe_pommel_ring', pommelRingGeo, matBrass);
        pommelRing.position.set(0, L.pommelY - 0.038 * S, 0);
        animGroup.add(pommelRing);
        pommelRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelY - 0.044 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('scythe_wool_tassel', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.142 * S, -0.014 * S]
        ], [0.015 * S, 0.024 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 7. Standard Sockets & Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY - 0.055 * S, bs * 1.00 + 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_scythe_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_scythe_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}