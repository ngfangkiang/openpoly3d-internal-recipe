// Asset: farsight_blue_orb | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase
export const meta = {
    id: 'farsight_blue_orb',
    name: 'Farsight Blue Orb',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'vision_relic'],
    sceneTags: ['orb', 'farsight', 'blue', 'arcane', 'relic', 'trinket', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbRadius: { type: 'number', group: 'proportion', default: 0.115, min: 0.095, max: 0.135, step: 0.01 },
        hasSightingRings: { type: 'boolean', group: 'structure', default: true },
        hasCrownFinial: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Farsight Orb',
            values: { rarity: 'epic', accentColor: '', orbRadius: 0.115, hasSightingRings: true, hasCrownFinial: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Scrying Bead',
            values: { rarity: 'rare', accentColor: '', orbRadius: 0.095, hasSightingRings: false, hasCrownFinial: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Oracle Astrolabe',
            values: { rarity: 'legendary', accentColor: '', orbRadius: 0.135, hasSightingRings: true, hasCrownFinial: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'All-Seeing Night Beacon',
            values: { rarity: 'epic', accentColor: '#00E5FF', orbRadius: 0.120, hasSightingRings: true, hasCrownFinial: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crownless Sentinel Orb',
            values: { rarity: 'legendary', accentColor: '#3B82F6', orbRadius: 0.115, hasSightingRings: true, hasCrownFinial: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arcane_vision_ward', 'astral_scrying_pedestal', 'sapphire_mana_chalice', 'runic_compass_trinket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbRadius = clamp(options.orbRadius, 0.095, 0.135, 0.115);
    const hasSightingRings = options.hasSightingRings !== undefined ? Boolean(options.hasSightingRings) : true;
    const hasCrownFinial = options.hasCrownFinial !== undefined ? Boolean(options.hasCrownFinial) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, orbRadius, hasSightingRings, hasCrownFinial, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { core: '#2F81F7', brass: '#98A8B8', steel: '#465264', stone: '#3A4352', wood: '#5E422A', iris: '#0B2447' },
        epic: { core: '#1EA7FF', brass: '#D4A24C', steel: '#4A5568', stone: '#323A48', wood: '#5A3A22', iris: '#081F44' },
        legendary: { core: '#00E5FF', brass: '#E8BC58', steel: '#3B485E', stone: '#28303E', wood: '#4E311C', iris: '#061A3A' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const rOrb = orbRadius * S;
    const baseH = 0.088 * S;
    const stemH = 0.068 * S;
    const orbCenterY = baseH + stemH + rOrb * 0.94;

    const L = strictLayout({
        S,
        rOrb,
        rCore: rOrb * 0.56,
        rBase: Math.max(0.118 * S, rOrb * 1.04),
        baseH,
        stemH,
        orbCenterY,
        rRing1: rOrb + 0.050 * S,
        rRing2: rOrb + 0.030 * S,
        hasSightingRings,
        hasCrownFinial
    });

    const matStone = makeMat('mat_orb_base_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_orb_wood_inlay', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_orb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_orb_steel', 'secondary_trim', {
        color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_orb_glass', 'glass_clear', {
        color: '#BCEEFF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_orb_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matPupil = makeMat('mat_orb_pupil', 'primary_surface', {
        color: pal.iris, roughness: 0.12, metalness: 0.28
    });

    registerMaterialEffect(matCore, {
        pulseHz: roleProfile.materialEffects.pulseHz || 0.75,
        pulseAmpRange: [0.85, 1.18]
    });

    const matEyeDecal = makeCanvasDecal('mat_orb_eye_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#182438';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.62, cy);
        ctx.quadraticCurveTo(cx, cy - r * 0.54, cx + r * 0.62, cy);
        ctx.quadraticCurveTo(cx, cy + r * 0.54, cx - r * 0.62, cy);
        ctx.stroke();

        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#081830';
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 0.07, r * 0.18, 0, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.18,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_orb_base_stone) matByName.mat_orb_base_stone.color.set(p.stone);
        if (matByName.mat_orb_wood_inlay) matByName.mat_orb_wood_inlay.color.set(p.wood);
        if (matByName.mat_orb_brass) matByName.mat_orb_brass.color.set(p.brass);
        if (matByName.mat_orb_steel) matByName.mat_orb_steel.color.set(p.steel);
        if (matByName.mat_orb_pupil) matByName.mat_orb_pupil.color.set(p.iris);
        if (matByName.mat_orb_core) {
            matByName.mat_orb_core.color.set(g);
            setDayEmissive(matByName.mat_orb_core, g, 0.42);
            setNightEmissive(matByName.mat_orb_core, g, 1.45);
        }
        if (matByName.mat_orb_eye_decal) {
            setDayEmissive(matByName.mat_orb_eye_decal, g, 0.12);
            setNightEmissive(matByName.mat_orb_eye_decal, g, 0.75);
        }
    });

    // 1. Grounded Arcane Pedestal Base & Stem
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase * 1.02, 0.018 * S],
        [L.rBase * 0.90, 0.036 * S],
        [L.rBase * 0.84, L.baseH * 0.72],
        [L.rBase * 0.68, L.baseH],
        [0, L.baseH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('orb_pedestal_base', baseGeo, matStone)));
    baseGeo.dispose();

    const baseWoodGeo = makeLatheProfile([
        [0, L.baseH * 0.56],
        [L.rBase * 0.88, L.baseH * 0.56],
        [L.rBase * 0.86, L.baseH * 0.76],
        [0, L.baseH * 0.76]
    ], 16);
    animGroup.add(makeMesh('orb_base_wood_inlay', baseWoodGeo, matWood));
    baseWoodGeo.dispose();

    const baseRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.016 * S],
        [L.rBase * 1.05, 0.016 * S],
        [L.rBase * 1.05, 0.032 * S],
        [L.rBase * 0.94, 0.036 * S],
        [0, 0.036 * S]
    ], 16));
    animGroup.add(makeMesh('orb_base_brass_rim', baseRimGeo, matBrass));
    baseRimGeo.dispose();

    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.012 * S],
        [L.rBase * 0.52, L.baseH - 0.012 * S],
        [L.rBase * 0.34, L.baseH + L.stemH * 0.45],
        [L.rBase * 0.46, L.baseH + L.stemH * 0.86],
        [L.rOrb * 0.54, L.orbCenterY - L.rOrb * 0.82],
        [0, L.orbCenterY - L.rOrb * 0.82]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('orb_chalice_stem', stemGeo, matSteel)));
    stemGeo.dispose();

    const lowerCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.orbCenterY - L.rOrb * 1.06],
        [L.rOrb * 0.46, L.orbCenterY - L.rOrb * 1.04],
        [L.rOrb * 0.68, L.orbCenterY - L.rOrb * 0.84],
        [L.rOrb * 0.62, L.orbCenterY - L.rOrb * 0.76],
        [0, L.orbCenterY - L.rOrb * 0.86]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('orb_lower_bezel_cup', lowerCupGeo, matBrass)));
    lowerCupGeo.dispose();

    // 4 Sculpted Cradle Prongs hugging lower orb hemisphere (zero glass clipping)
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const elev = -Math.PI * 0.48 + t * (Math.PI * 0.34);
            const r = L.rOrb + 0.012 * S + (1 - t) * 0.008 * S;
            const py = L.orbCenterY + Math.sin(elev) * r;
            const pr = Math.max(L.rBase * 0.36, Math.cos(elev) * r);
            pts.push([c * pr, py, s * pr]);
        }
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            pts,
            [0.011 * S, 0.010 * S, 0.0085 * S, 0.0065 * S],
            12, 6, { profile: 'strap', aspect: 1.5, capEnds: true }
        ));
        animGroup.add(makeMesh(`orb_cradle_prong_${i + 1}`, prongGeo, matBrass));
        prongGeo.dispose();
    }

    // 4 Chunky Base Rivets + Front & Rear Pedestal Plaques
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const rivet = makeMesh(`orb_base_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(Math.cos(a) * L.rBase * 0.94, 0.044 * S, Math.sin(a) * L.rBase * 0.94);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.007 * S, 2, 2.4));
    const frontPlaque = makeMesh('orb_front_plaque', plaqueGeo, matBrass);
    frontPlaque.position.set(0, L.baseH * 0.52, L.rBase * 0.85);
    animGroup.add(frontPlaque);

    const rearPlaque = makeMesh('orb_rear_plaque', plaqueGeo, matSteel);
    rearPlaque.position.set(0, L.baseH * 0.52, -L.rBase * 0.85);
    animGroup.add(rearPlaque);
    plaqueGeo.dispose();

    const rearGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
    const rearGem = makeMesh('orb_rear_rune_gem', rearGemGeo, matCore, false);
    rearGem.position.set(0, L.baseH * 0.52, -(L.rBase * 0.85 + 0.012 * S));
    animGroup.add(rearGem);
    rearGemGeo.dispose();

    mountSurfaceDecal('orb_front_eye_emblem', frontPlaque, matEyeDecal, [0.046 * S, 0.046 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 2. Outer Crystal Sphere & Top Bezel Cap
    const glassPts = [];
    const latSteps = 14;
    for (let i = 0; i <= latSteps; i++) {
        const phi = -Math.PI * 0.5 + (i / latSteps) * Math.PI;
        const r = i === 0 || i === latSteps ? 0 : Math.cos(phi) * L.rOrb;
        const y = L.orbCenterY + Math.sin(phi) * L.rOrb;
        glassPts.push([r, y]);
    }
    const glassGeo = makeLatheProfile(glassPts, 20);
    animGroup.add(markNamedPart(makeMesh('farsight_outer_crystal', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.orbCenterY + L.rOrb * 0.90],
        [L.rOrb * 0.42, L.orbCenterY + L.rOrb * 0.92],
        [L.rOrb * 0.34, L.orbCenterY + L.rOrb * 1.06],
        [0, L.orbCenterY + L.rOrb * 1.08]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('orb_top_bezel_cap', topCapGeo, matBrass)));
    topCapGeo.dispose();

    // 3. Central Energy Core & All-Seeing Farsight Eye (core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion.spinRpm || 8,
            spinAxis: 'y',
            bobAmpMeters: 0.006 * S,
            bobHz: 0.65
        }
    });

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    corePivot.add(markNamedPart(makeMesh('farsight_sapphire_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    const irisGeo = makeLatheProfile([
        [L.rCore * 0.52, -0.005 * S],
        [L.rCore * 0.76, -0.005 * S],
        [L.rCore * 0.76, 0.005 * S],
        [L.rCore * 0.52, 0.005 * S]
    ], 16);
    for (const [sideTag, zSign] of [['front', 1], ['back', -1]]) {
        const irisRing = makeMesh(`farsight_iris_ring_${sideTag}`, irisGeo, matBrass, false);
        irisRing.rotation.x = Math.PI * 0.5;
        irisRing.position.set(0, 0, zSign * L.rCore * 0.86);
        corePivot.add(irisRing);
    }
    irisGeo.dispose();

    const pupilGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.36, 0)));
    const pupilMesh = makeMesh('farsight_vertical_pupil', pupilGeo, matPupil, false);
    pupilMesh.scale.set(0.42, 1.35, 1.95);
    corePivot.add(pupilMesh);
    pupilGeo.dispose();

    // 4. Optional Ornate Crown Finial & Sighting Wing Tabs
    if (L.hasCrownFinial) {
        const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.orbCenterY + L.rOrb * 1.02],
            [0.024 * S, L.orbCenterY + L.rOrb * 1.06],
            [0.015 * S, L.orbCenterY + L.rOrb * 1.32],
            [0.022 * S, L.orbCenterY + L.rOrb * 1.46],
            [0, L.orbCenterY + L.rOrb * 1.72]
        ], 10));
        animGroup.add(markNamedPart(makeMesh('orb_crown_spire', spireGeo, matBrass)));
        spireGeo.dispose();

        const tipGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        const tipGem = makeMesh('orb_crown_tip_gem', tipGemGeo, matCore, false);
        tipGem.position.set(0, L.orbCenterY + L.rOrb * 1.48, 0);
        animGroup.add(tipGem);
        tipGemGeo.dispose();

        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.020 * S, 0.012 * S, 0.004 * S, 1, 2.4));
        for (const [tag, xSign] of [['l', 1], ['r', -1]]) {
            const wing = makeMesh(`orb_crown_wing_${tag}`, wingGeo, matSteel);
            wing.position.set(xSign * 0.036 * S, L.orbCenterY + L.rOrb * 1.24, 0);
            wing.rotation.z = xSign * 0.38;
            animGroup.add(wing);
        }
        wingGeo.dispose();
    }

    // 5. Optional Dual Articulated Astrolabe Sighting Rings (ring_1_pivot, ring_2_pivot)
    if (L.hasSightingRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.30, 0, 0.20] });

        const ring1Pts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ring1Pts.push([Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1]);
        }
        const ring1Geo = bakeConvexEdgeHighlight(makeTaperedTube(ring1Pts, 0.0068 * S, 28, 6, {
            closed: true, profile: 'strap', aspect: 1.75, normalHint: [0, 1, 0]
        }));
        const ring1Mesh = markNamedPart(makeMesh('orb_astrolabe_ring_outer', ring1Geo, matBrass));
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const ptrGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.012 * S, 0.024 * S, 0.003 * S, 1, 2.3));
        const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.008 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const c = Math.cos(a), s = Math.sin(a);
            const ptr = makeMesh(`orb_ring1_sight_fin_${i + 1}`, ptrGeo, matSteel);
            ptr.position.set(c * (L.rRing1 + 0.009 * S), 0, s * (L.rRing1 + 0.009 * S));
            ptr.rotation.y = -a + Math.PI * 0.5;
            ptr.userData.allowFloat = true;
            ring1Offset.add(ptr);

            const pip = makeMesh(`orb_ring1_rune_pip_${i + 1}`, pipGeo, matCore, false);
            pip.position.set(c * (L.rRing1 + 0.018 * S), 0, s * (L.rRing1 + 0.018 * S));
            pip.userData.allowFloat = true;
            ring1Offset.add(pip);
        }
        ptrGeo.dispose();
        pipGeo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -20, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.36, 0, -0.26] });

        const ring2Pts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ring2Pts.push([Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2]);
        }
        const ring2Geo = bakeConvexEdgeHighlight(makeTaperedTube(ring2Pts, 0.0052 * S, 26, 6, {
            closed: true, profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0]
        }));
        const ring2Mesh = markNamedPart(makeMesh('orb_astrolabe_ring_inner', ring2Geo, matSteel));
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const vernierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.3));
        for (const [tag, xSign] of [['l', 1], ['r', -1]]) {
            const vernier = makeMesh(`orb_ring2_vernier_${tag}`, vernierGeo, matBrass);
            vernier.position.set(xSign * L.rRing2, 0, 0);
            vernier.userData.allowFloat = true;
            ring2Offset.add(vernier);
        }
        vernierGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, {
        name: 'col_farsight_orb_main',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'pickup'
    });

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