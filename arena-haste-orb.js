// Asset: arena_haste_orb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Role: powerup_relic | Rig: handheld_showcase (core_pivot + ring_1/2_pivot)
export const meta = {
    id: 'arena_haste_orb',
    name: 'Arena Haste Orb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'speed_powerup', 'arena_buff'],
    sceneTags: ['orb', 'haste', 'speed', 'powerup', 'arena', 'pickup', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tier: { type: 'select', group: 'style', default: 'turbo', options: ['standard', 'turbo', 'overdrive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        ringCount: { type: 'select', group: 'structure', default: 'dual', options: ['single', 'dual'] },
        hasWingFinials: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Turbo Haste Orb', values: { tier: 'turbo', accentColor: '', orbScale: 1.0, ringCount: 'dual', hasWingFinials: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Speed Core', values: { tier: 'standard', accentColor: '', orbScale: 0.85, ringCount: 'single', hasWingFinials: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Overdrive Relic', values: { tier: 'overdrive', accentColor: '', orbScale: 1.15, ringCount: 'dual', hasWingFinials: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Arena Night Surge', values: { tier: 'turbo', accentColor: '#00E5FF', orbScale: 1.05, ringCount: 'dual', hasWingFinials: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Gyro Orb', values: { tier: 'overdrive', accentColor: '#FF9E2C', orbScale: 1.0, ringCount: 'single', hasWingFinials: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arena_shield_orb', 'arena_damage_crystal', 'arena_jump_pad', 'arena_heal_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tier = pick(options.tier, ['standard', 'turbo', 'overdrive'], 'turbo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbScale = clamp(options.orbScale, 0.85, 1.18, 1.0);
    const ringCount = pick(options.ringCount, ['single', 'dual'], 'dual');
    const hasWingFinials = options.hasWingFinials !== undefined ? Boolean(options.hasWingFinials) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ tier, accentColor, orbScale, ringCount, hasWingFinials, nightMode, scale: S });

    const rarityMap = { standard: 'rare', turbo: 'epic', overdrive: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[tier] || 'epic'
    });

    const PALETTES = {
        standard: { base: '#495260', trim: '#2E3540', metal: '#B8C4D0', wing: '#2F6FD6', core: '#26D6FF' },
        turbo: { base: '#3F4756', trim: '#272D38', metal: '#D4A24C', wing: '#1E88E5', core: '#00E5FF' },
        overdrive: { base: '#3D3744', trim: '#25212B', metal: '#E6B84C', wing: '#C93B4B', core: '#FF9E2C' }
    };
    const pal = PALETTES[tier] || PALETTES.turbo;
    const coreHex = resolveHex(accentColor, pal.core);

    const rOrbVal = 0.112 * orbScale * S;
    const rRing1InnerVal = rOrbVal + 0.030 * S;
    const rRing1OuterVal = rRing1InnerVal + 0.020 * S;
    const rRing2InnerVal = rRing1OuterVal + 0.016 * S;
    const rRing2OuterVal = rRing2InnerVal + 0.014 * S;
    const baseHVal = 0.104 * S;

    const L = strictLayout({
        S,
        baseH: baseHVal,
        rBase: 0.168 * S,
        rOrb: rOrbVal,
        rInnerCore: rOrbVal * 0.54,
        rCap: rOrbVal * 0.42,
        rRing1Inner: rRing1InnerVal,
        rRing1Outer: rRing1OuterVal,
        rRing2Inner: rRing2InnerVal,
        rRing2Outer: rRing2OuterVal,
        orbY: baseHVal + rOrbVal + 0.122 * S,
        clawTopY: baseHVal + 0.082 * S,
        isDualRing: ringCount === 'dual'
    });

    const matBase = makeMat('mat_haste_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_haste_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.30, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_haste_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matWing = makeMat('mat_haste_wing', 'primary_surface', {
        color: pal.wing, roughness: 0.40, metalness: 0.14, aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_haste_glass', 'glass_clear', {
        color: '#D8F6FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false, aoAxis: 'uniform'
    });
    const matCore = makeMat('mat_haste_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10, aoAxis: 'uniform',
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.6, pulseAmpRange: [0.85, 1.25] });

    const matBadgeDecal = makeCanvasDecal('mat_haste_emblem', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#1E242E';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        for (const dy of [-0.14, 0.12]) {
            ctx.beginPath();
            ctx.moveTo(cx, cy + (dy - 0.16) * h);
            ctx.lineTo(cx + 0.24 * w, cy + (dy + 0.06) * h);
            ctx.lineTo(cx + 0.14 * w, cy + (dy + 0.13) * h);
            ctx.lineTo(cx, cy + (dy - 0.02) * h);
            ctx.lineTo(cx - 0.14 * w, cy + (dy + 0.13) * h);
            ctx.lineTo(cx - 0.24 * w, cy + (dy + 0.06) * h);
            ctx.closePath();
            ctx.fill();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.15,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.tier] || PALETTES.turbo;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_haste_base) matByName.mat_haste_base.color.set(p.base);
        if (matByName.mat_haste_trim) matByName.mat_haste_trim.color.set(p.trim);
        if (matByName.mat_haste_metal) matByName.mat_haste_metal.color.set(p.metal);
        if (matByName.mat_haste_wing) matByName.mat_haste_wing.color.set(p.wing);
        if (matByName.mat_haste_core) {
            matByName.mat_haste_core.color.set(g);
            setDayEmissive(matByName.mat_haste_core, g, 0.42);
            setNightEmissive(matByName.mat_haste_core, g, 1.55);
        }
        if (matByName.mat_haste_emblem) {
            setDayEmissive(matByName.mat_haste_emblem, g, 0.18);
            setNightEmissive(matByName.mat_haste_emblem, g, 0.72);
        }
    });

    // 1. Grounded Arena Emitter Pedestal
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, 0.022 * S], [L.rBase * 0.90, 0.036 * S],
        [L.rBase * 0.84, L.baseH * 0.74], [L.rBase * 0.72, L.baseH],
        [L.rBase * 0.46, L.baseH], [L.rBase * 0.42, L.baseH - 0.016 * S], [0, L.baseH - 0.016 * S]
    ], 16));
    const plinthMesh = markNamedPart(makeMesh('pedestal_plinth', plinthGeo, matBase));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.70, L.baseH - 0.012 * S], [L.rBase * 0.78, L.baseH - 0.012 * S],
        [L.rBase * 0.78, L.baseH + 0.010 * S], [L.rBase * 0.64, L.baseH + 0.014 * S],
        [L.rBase * 0.48, L.baseH + 0.008 * S], [L.rBase * 0.48, L.baseH - 0.012 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('pedestal_emitter_collar', collarGeo, matTrim)));
    collarGeo.dispose();

    const emitterLensGeo = makeLatheProfile([
        [0, L.baseH - 0.014 * S], [L.rBase * 0.44, L.baseH - 0.014 * S],
        [L.rBase * 0.40, L.baseH + 0.004 * S], [0, L.baseH + 0.010 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('pedestal_emitter_lens', emitterLensGeo, matCore, false)));
    emitterLensGeo.dispose();

    // Front & Back Haste Medallion Plates + Decals
    for (const [sideTag, zSign, face] of [['front', 1, '+z'], ['rear', -1, '-z']]) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.006 * S, 2, 2.4));
        const plateMesh = makeMesh(`pedestal_badge_plate_${sideTag}`, plateGeo, matTrim);
        plateMesh.position.set(0, L.baseH * 0.48, zSign * (L.rBase * 0.84));
        animGroup.add(plateMesh);
        plateGeo.dispose();
        mountSurfaceDecal(`pedestal_haste_decal_${sideTag}`, plateMesh, matBadgeDecal, [0.046 * S, 0.046 * S], {
            face, shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 4 Curved Arena Cradle Claws (strictly clear of orb & rings)
    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const clawPts = [
            [c * L.rBase * 0.76, L.baseH * 0.48, s * L.rBase * 0.76],
            [c * L.rBase * 0.90, L.baseH * 0.88, s * L.rBase * 0.90],
            [c * L.rBase * 0.94, L.baseH + 0.042 * S, s * L.rBase * 0.94],
            [c * (L.rBase * 0.82), L.clawTopY, s * (L.rBase * 0.82)]
        ];
        const clawGeo = makeTaperedTube(clawPts, [0.015 * S, 0.014 * S, 0.011 * S, 0.007 * S], 10, 6, { profile: 'rect', aspect: 1.35 });
        animGroup.add(makeMesh(`pedestal_cradle_claw_${i + 1}`, clawGeo, matMetal));
        clawGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.030 * S, 0.036 * S, 0.005 * S, 1, 2.2));
        const foot = makeMesh(`pedestal_claw_mount_${i + 1}`, footGeo, matTrim);
        foot.position.set(c * L.rBase * 0.82, L.baseH * 0.42, s * L.rBase * 0.82);
        foot.rotation.y = -ang;
        animGroup.add(foot);
        footGeo.dispose();

        const riv = makeMesh(`pedestal_claw_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(c * L.rBase * 0.91, L.baseH * 0.48, s * L.rBase * 0.91);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 2. Central Levitating Haste Orb Core (core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 1.1 }
    });

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rInnerCore * 1.18],
        [L.rInnerCore * 0.72, -L.rInnerCore * 0.38],
        [L.rInnerCore, 0],
        [L.rInnerCore * 0.72, L.rInnerCore * 0.38],
        [0, L.rInnerCore * 1.18]
    ], 8)));
    const crystalMesh = markNamedPart(makeMesh('orb_haste_crystal', crystalGeo, matCore, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    // Sculpted internal speed chevrons nested around the crystal inside the glass sphere
    const chevPts = [
        [0, 0.044 * S], [0.048 * S, 0.008 * S], [0.032 * S, -0.006 * S],
        [0, 0.018 * S], [-0.032 * S, -0.006 * S], [-0.048 * S, 0.008 * S]
    ];
    const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevPts, 0.010 * S, 0.0025 * S, { cornerRadius: 0.002 * S }));
    for (const [ci, zSign, yOff] of [[1, 1, 0.008 * S], [2, -1, -0.008 * S]]) {
        const chev = makeMesh(`orb_inner_chevron_${ci}`, chevGeo, matMetal, false);
        chev.position.set(0, yOff, zSign * (L.rInnerCore * 0.78));
        chev.userData.allowFloat = true;
        corePivot.add(chev);
    }
    chevGeo.dispose();

    // Outer translucent glass orb shell
    const glassPts = [];
    for (let i = 0; i <= 14; i++) {
        const th = -Math.PI * 0.5 + (i / 14) * Math.PI;
        glassPts.push([Math.max(0, Math.cos(th) * L.rOrb), Math.sin(th) * L.rOrb]);
    }
    const glassGeo = makeLatheProfile(glassPts, 20);
    const glassMesh = markNamedPart(makeMesh('orb_containment_glass', glassGeo, matGlass, false));
    glassMesh.userData.allowFloat = true;
    corePivot.add(glassMesh);
    glassGeo.dispose();

    // Polar Energy Caps (Top & Bottom)
    for (const [tag, ySign] of [['top', 1], ['bot', -1]]) {
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, ySign * (L.rOrb * 0.88)],
            [L.rCap, ySign * (L.rOrb * 0.88)],
            [L.rCap * 0.86, ySign * (L.rOrb + 0.018 * S)],
            [L.rCap * 0.45, ySign * (L.rOrb + 0.026 * S)],
            [0, ySign * (L.rOrb + 0.026 * S)]
        ], 12));
        const capMesh = makeMesh(`orb_pole_cap_${tag}`, capGeo, matMetal);
        capMesh.userData.allowFloat = true;
        corePivot.add(capMesh);
        capGeo.dispose();
    }

    if (hasWingFinials) {
        const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.rOrb + 0.022 * S], [L.rCap * 0.36, L.rOrb + 0.022 * S],
            [L.rCap * 0.14, L.rOrb + 0.068 * S], [0, L.rOrb + 0.078 * S]
        ], 8));
        const spireMesh = markNamedPart(makeMesh('orb_crown_spire', spireGeo, matWing));
        spireMesh.userData.allowFloat = true;
        corePivot.add(spireMesh);
        spireGeo.dispose();
    }

    // 3. Primary Orbiting Gyroscopic Speed Ring (ring_1_pivot)
    const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y' }
    });
    const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.40, 0, 0.20] });

    const ring1H = 0.014 * S;
    const ring1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRing1Inner, -ring1H * 0.5],
        [L.rRing1Outer, -ring1H * 0.35],
        [L.rRing1Outer, ring1H * 0.35],
        [L.rRing1Inner, ring1H * 0.5],
        [L.rRing1Inner, -ring1H * 0.5]
    ], 24));
    const ring1Mesh = markNamedPart(makeMesh('gyro_ring_primary', ring1Geo, matMetal));
    ring1Mesh.userData.allowFloat = true;
    ring1Offset.add(ring1Mesh);
    ring1Geo.dispose();

    const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.026 * S, 0.004 * S, 1, 2.3));
    const wingFinPts = [
        [0, 0], [0.056 * S, 0.018 * S], [0.072 * S, 0.004 * S],
        [0.036 * S, -0.016 * S], [0, -0.012 * S]
    ];
    const wingFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingFinPts, 0.010 * S, 0.0025 * S, { cornerRadius: 0.002 * S }));

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const c = Math.cos(ang), s = Math.sin(ang);
        const rMid = (L.rRing1Inner + L.rRing1Outer) * 0.5;
        const rNode = makeMesh(`gyro_ring_node_${i + 1}`, nodeGeo, matTrim);
        rNode.position.set(c * rMid, 0, s * rMid);
        rNode.rotation.y = -ang;
        rNode.userData.allowFloat = true;
        ring1Offset.add(rNode);

        if (hasWingFinials) {
            const fin = makeMesh(`gyro_speed_winglet_${i + 1}`, wingFinGeo, matWing);
            fin.position.set(c * (L.rRing1Outer - 0.004 * S), 0, s * (L.rRing1Outer - 0.004 * S));
            fin.rotation.y = -ang;
            fin.userData.allowFloat = true;
            ring1Offset.add(fin);
        }
    }
    nodeGeo.dispose();
    wingFinGeo.dispose();

    // 4. Secondary Counter-Rotating Speed Ring (ring_2_pivot, toggled by ringCount === 'dual')
    if (L.isDualRing) {
        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -48, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.46, 0.35, -0.24] });

        const ring2H = 0.010 * S;
        const ring2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing2Inner, -ring2H * 0.5],
            [L.rRing2Outer, -ring2H * 0.35],
            [L.rRing2Outer, ring2H * 0.35],
            [L.rRing2Inner, ring2H * 0.5],
            [L.rRing2Inner, -ring2H * 0.5]
        ], 24));
        const ring2Mesh = markNamedPart(makeMesh('gyro_ring_secondary', ring2Geo, matTrim));
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
        for (const [pi, xSign] of [[1, 1], [2, -1]]) {
            const pip = makeMesh(`gyro_energy_pip_${pi}`, pipGeo, matCore, false);
            pip.position.set(xSign * (L.rRing2Outer + 0.003 * S), 0, 0);
            pip.userData.allowFloat = true;
            ring2Offset.add(pip);
        }
        pipGeo.dispose();
    }

    // 5. Sockets & Physics Collider
    addSocket('pickup_center', animGroup, [0, L.orbY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_arena_haste_orb', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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