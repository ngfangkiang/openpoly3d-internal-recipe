// Asset: arena_shield_orb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Sculpted octagonal projector plinth + volumetric faceted shield core + counter-rotating gyro shield rings.
// Knobs: rarity, accentColor, orbRadius, ringTiers, hasShieldCrests, nightMode, scale.

export const meta = {
    id: 'arena_shield_orb',
    name: 'Arena Shield Orb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'shield_powerup'],
    sceneTags: ['arena', 'shield', 'orb', 'powerup', 'pickup', 'energy', 'sci_fi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbRadius: { type: 'number', group: 'proportion', default: 0.145, min: 0.115, max: 0.175, step: 0.01 },
        ringTiers: { type: 'select', group: 'structure', default: '2', options: ['0', '1', '2'] },
        hasShieldCrests: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aegis Arena Orb',
            values: { rarity: 'epic', accentColor: '', orbRadius: 0.145, ringTiers: '2', hasShieldCrests: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Shield Cell',
            values: { rarity: 'common', accentColor: '', orbRadius: 0.120, ringTiers: '0', hasShieldCrests: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Overcharge Bastion Orb',
            values: { rarity: 'legendary', accentColor: '', orbRadius: 0.170, ringTiers: '2', hasShieldCrests: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Pulse Shield',
            values: { rarity: 'epic', accentColor: '#00E5FF', orbRadius: 0.150, ringTiers: '2', hasShieldCrests: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Solar Single-Ring Orb',
            values: { rarity: 'rare', accentColor: '#FF9E2C', orbRadius: 0.145, ringTiers: '1', hasShieldCrests: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arena_health_capsule', 'arena_speed_boost_pad', 'arena_ammo_crate', 'arena_jump_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbRadius = clamp(options.orbRadius, 0.115, 0.175, 0.145);
    const ringTiers = pick(String(options.ringTiers ?? '2'), ['0', '1', '2'], '2');
    const ringCount = Number(ringTiers);
    const hasShieldCrests = options.hasShieldCrests !== undefined ? Boolean(options.hasShieldCrests) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, orbRadius, ringTiers, hasShieldCrests, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { chassis: '#CFD8E3', metal: '#8E99A8', dark: '#3A414A', core: '#38BDF8', glass: '#BAE6FD', badge: '#0284C7' },
        rare: { chassis: '#DCE7F5', metal: '#B8C4D0', dark: '#333C4A', core: '#2F81F7', glass: '#A5D8FF', badge: '#1D4ED8' },
        epic: { chassis: '#E4EAF2', metal: '#D4A24C', dark: '#323846', core: '#00E5FF', glass: '#B2F5FF', badge: '#0891B2' },
        legendary: { chassis: '#F2EDE4', metal: '#E6B84C', dark: '#2E313B', core: '#FF9E2C', glass: '#FFE0B2', badge: '#D97706' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const rOrb = orbRadius * S;
    const maxBodyOuterR = rOrb + (hasShieldCrests ? 0.026 * S : 0.008 * S);
    const L = strictLayout({
        S,
        rOrb,
        maxBodyOuterR,
        rBase: Math.max(0.155 * S, rOrb * 1.08),
        baseH: 0.095 * S,
        orbGapY: 0.072 * S,
        orbCenterY: 0.095 * S + 0.072 * S + rOrb,
        rRing1: maxBodyOuterR + 0.038 * S,
        rTube1: 0.010 * S,
        rRing2: maxBodyOuterR + 0.072 * S,
        rTube2: 0.0085 * S,
        ringCount,
        hasShieldCrests
    });

    const matRubber = makeMat('mat_orb_rubber', 'secondary_trim', {
        color: '#2B313B', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matChassis = makeMat('mat_orb_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matDarkMetal = makeMat('mat_orb_dark_metal', 'secondary_trim', {
        color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matMetal = makeMat('mat_orb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCore = makeMat('mat_orb_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_orb_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });

    registerMaterialEffect(matCore, {
        pulseHz: roleProfile.materialEffects?.pulseHz || 1.4,
        pulseAmpRange: [0.85, 1.30]
    });

    const matShieldDecal = makeCanvasDecal('mat_orb_shield_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#1E2430';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.56);
        ctx.lineTo(cx + rad * 0.44, cy - rad * 0.32);
        ctx.lineTo(cx + rad * 0.34, cy + rad * 0.22);
        ctx.lineTo(cx, cy + rad * 0.56);
        ctx.lineTo(cx - rad * 0.34, cy + rad * 0.22);
        ctx.lineTo(cx - rad * 0.44, cy - rad * 0.32);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(w * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHD', cx, cy + rad * 0.02, w * 0.52);
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_orb_chassis) matByName.mat_orb_chassis.color.set(p.chassis);
        if (matByName.mat_orb_metal) matByName.mat_orb_metal.color.set(p.metal);
        if (matByName.mat_orb_dark_metal) matByName.mat_orb_dark_metal.color.set(p.dark);
        if (matByName.mat_orb_glass) matByName.mat_orb_glass.color.set(p.glass);
        if (matByName.mat_orb_core) {
            matByName.mat_orb_core.color.set(c);
            setDayEmissive(matByName.mat_orb_core, c, 0.42);
            setNightEmissive(matByName.mat_orb_core, c, 1.45);
        }
        if (matByName.mat_orb_shield_decal) {
            setDayEmissive(matByName.mat_orb_shield_decal, c, 0.18);
            setNightEmissive(matByName.mat_orb_shield_decal, c, 0.75);
        }
    });

    const markFloat = (mesh) => {
        mesh.userData.allowFloat = true;
        return mesh;
    };

    const makeRingPoints = (rad, count) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2;
            pts.push([Math.cos(a) * rad, 0, Math.sin(a) * rad]);
        }
        return pts;
    };

    // --- 1. Grounded Octagonal Arena Projector Plinth ---
    const footGeo = makeLatheProfile([
        [0, 0], [L.rBase * 1.02, 0], [L.rBase * 1.04, 0.018 * S],
        [L.rBase * 0.96, 0.028 * S], [0, 0.028 * S]
    ], 8);
    animGroup.add(markNamedPart(makeMesh('projector_rubber_foot', footGeo, matRubber)));
    footGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.022 * S], [L.rBase * 0.94, 0.022 * S], [L.rBase * 0.90, L.baseH * 0.62],
        [L.rBase * 0.72, L.baseH * 0.88], [L.rBase * 0.62, L.baseH], [0, L.baseH]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('projector_plinth_chassis', plinthGeo, matChassis)));
    plinthGeo.dispose();

    const emitterBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.36, L.baseH - 0.008 * S], [L.rBase * 0.64, L.baseH - 0.006 * S],
        [L.rBase * 0.60, L.baseH + 0.016 * S], [L.rBase * 0.42, L.baseH + 0.016 * S],
        [L.rBase * 0.36, L.baseH - 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('projector_emitter_bezel', emitterBezelGeo, matDarkMetal));
    emitterBezelGeo.dispose();

    const emitterLensGeo = makeLatheProfile([
        [0, L.baseH - 0.002 * S], [L.rBase * 0.40, L.baseH - 0.002 * S],
        [L.rBase * 0.36, L.baseH + 0.010 * S], [0, L.baseH + 0.014 * S]
    ], 16);
    animGroup.add(makeMesh('projector_emitter_lens', emitterLensGeo, matCore, false));
    emitterLensGeo.dispose();

    // 4 Radial Projector Claws & Hardware Bolts
    const boltGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0.008 * S, 0.015 * S], [0, 0.015 * S]
    ], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const clawPts = [
            [c * L.rBase * 0.74, L.baseH * 0.35, s * L.rBase * 0.74],
            [c * L.rBase * 0.92, L.baseH * 0.72, s * L.rBase * 0.92],
            [c * L.rBase * 0.70, L.baseH + 0.048 * S, s * L.rBase * 0.70]
        ];
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(clawPts, [0.022 * S, 0.019 * S, 0.013 * S], 10, 6, { profile: 'rect' }));
        animGroup.add(makeMesh(`projector_claw_${i + 1}`, clawGeo, matDarkMetal));
        clawGeo.dispose();

        const tipGeo = makeRoundedBox(0.020 * S, 0.020 * S, 0.020 * S, 0.004 * S, 1, 2.4);
        const tip = makeMesh(`projector_claw_cap_${i + 1}`, tipGeo, matMetal);
        tip.position.set(c * L.rBase * 0.70, L.baseH + 0.048 * S, s * L.rBase * 0.70);
        tip.rotation.y = -ang;
        animGroup.add(tip);
        tipGeo.dispose();

        if (L.hasShieldCrests) {
            const finGeo = makeRoundedBox(0.012 * S, 0.046 * S, 0.036 * S, 0.003 * S, 1, 2.3);
            const fin = makeMesh(`projector_stabilizer_fin_${i + 1}`, finGeo, matChassis);
            fin.position.set(c * L.rBase * 0.88, L.baseH * 0.58, s * L.rBase * 0.88);
            fin.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(fin);
            finGeo.dispose();
        }

        const bAng = i * Math.PI * 0.5;
        const bolt = makeMesh(`projector_rim_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(Math.cos(bAng) * L.rBase * 0.78, L.baseH * 0.76, Math.sin(bAng) * L.rBase * 0.78);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Front & Back Medallion Plaques with Circular Decals
    for (const [tag, zSign, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.032 * S, 0.014 * S], [0.027 * S, 0.018 * S], [0, 0.018 * S]
        ], 16));
        medGeo.rotateX(zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
        const med = makeMesh(`projector_badge_${tag}`, medGeo, matMetal);
        med.position.set(0, L.baseH * 0.48, zSign * (L.rBase * 0.86));
        animGroup.add(med);
        medGeo.dispose();

        mountSurfaceDecal(`projector_badge_decal_${tag}`, med, matShieldDecal, [0.048 * S, 0.048 * S], {
            face, shape: 'circle', surfaceOffset: 0.0045
        });
    }

    // --- 2. Levitating Energy Shield Core (`core_pivot`) ---
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.9 }
    });

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rOrb * 0.60, 1)));
    corePivot.add(markNamedPart(markFloat(makeMesh('shield_core_crystal', crystalGeo, matCore, false))));
    crystalGeo.dispose();

    // Sculpted Front & Back Shield Chevron Emblems embedded around Core
    const chevronPts = [
        [0, 0.064 * S], [0.046 * S, 0.038 * S], [0.038 * S, -0.022 * S],
        [0, -0.064 * S], [-0.038 * S, -0.022 * S], [-0.046 * S, 0.038 * S]
    ];
    const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevronPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
    for (const [tag, zSign] of [['front', 1], ['back', -1]]) {
        const chev = markFloat(makeMesh(`shield_core_emblem_${tag}`, chevronGeo, matMetal));
        chev.position.set(0, 0, zSign * L.rOrb * 0.56);
        corePivot.add(chev);
    }
    chevronGeo.dispose();

    // Top & Bottom Containment Pole Caps on Outer Orb Shell
    const poleCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rOrb * 0.34, 0], [L.rOrb * 0.28, 0.018 * S], [0, 0.024 * S]
    ], 12));
    const topCap = markFloat(makeMesh('shield_orb_pole_top', poleCapGeo, matMetal));
    topCap.position.set(0, L.rOrb - 0.008 * S, 0);
    corePivot.add(topCap);

    const botCap = markFloat(makeMesh('shield_orb_pole_bottom', poleCapGeo, matMetal));
    botCap.position.set(0, -(L.rOrb - 0.008 * S), 0);
    botCap.rotation.z = Math.PI;
    corePivot.add(botCap);
    poleCapGeo.dispose();

    // Single Outer Translucent Containment Sphere (glTF 2.0 Zero-Flicker Single BLEND Cap)
    const shellGeo = new THREE.SphereGeometry(L.rOrb, lodSeg(20, 12), lodSeg(14, 10));
    corePivot.add(markNamedPart(markFloat(makeMesh('shield_orb_bubble', shellGeo, matGlass, false))));
    shellGeo.dispose();

    // Optional Armored Shield Bumper Crests (`hasShieldCrests`)
    if (L.hasShieldCrests) {
        const crestPts = [
            [0, 0.056 * S], [0.038 * S, 0.034 * S], [0.032 * S, -0.024 * S],
            [0, -0.052 * S], [-0.032 * S, -0.024 * S], [-0.038 * S, 0.034 * S]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.012 * S, 0.0035 * S, { axis: 'z', bevelSegments: 2 }));
        const barGeo = makeRoundedBox(0.014 * S, 0.048 * S, 0.008 * S, 0.0025 * S, 1, 2.3);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const c = Math.cos(ang), s = Math.sin(ang);
            const rCrest = L.rOrb + 0.014 * S;
            const crest = markFloat(makeMesh(`shield_bumper_crest_${i + 1}`, crestGeo, matChassis));
            crest.position.set(s * rCrest, 0, c * rCrest);
            crest.rotation.y = ang;
            corePivot.add(crest);

            const bar = markFloat(makeMesh(`shield_bumper_pip_${i + 1}`, barGeo, matCore, false));
            bar.position.set(s * (rCrest + 0.007 * S), 0, c * (rCrest + 0.007 * S));
            bar.rotation.y = ang;
            corePivot.add(bar);
        }
        crestGeo.dispose();
        barGeo.dispose();
    }

    // --- 3. Orbiting Gyroscopic Shield Rings (`ring_1_pivot`, `ring_2_pivot`) ---
    if (L.ringCount >= 1) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.42, 0, 0.24] });

        const ring1Geo = bakeConvexEdgeHighlight(makeTaperedTube(
            makeRingPoints(L.rRing1, lodSeg(24, 14)), L.rTube1, lodSeg(28, 16), 8,
            { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] }
        ));
        ring1Offset.add(markNamedPart(markFloat(makeMesh('gyro_ring_inner', ring1Geo, matMetal))));
        ring1Geo.dispose();

        const node1Geo = makeRoundedBox(0.024 * S, 0.022 * S, 0.030 * S, 0.004 * S, 1, 2.3);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const node = markFloat(makeMesh(`gyro_ring_inner_node_${i + 1}`, node1Geo, matDarkMetal));
            node.position.set(Math.cos(ang) * L.rRing1, 0, Math.sin(ang) * L.rRing1);
            node.rotation.y = -ang;
            ring1Offset.add(node);
        }
        node1Geo.dispose();
    }

    if (L.ringCount >= 2) {
        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.38, 0, -0.32] });

        const ring2Geo = bakeConvexEdgeHighlight(makeTaperedTube(
            makeRingPoints(L.rRing2, lodSeg(28, 16)), L.rTube2, lodSeg(32, 18), 8,
            { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] }
        ));
        ring2Offset.add(markNamedPart(markFloat(makeMesh('gyro_ring_outer', ring2Geo, matChassis))));
        ring2Geo.dispose();

        const node2Geo = makeRoundedBox(0.020 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.3);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const node = markFloat(makeMesh(`gyro_ring_outer_node_${i + 1}`, node2Geo, matCore, false));
            node.position.set(Math.cos(ang) * L.rRing2, 0, Math.sin(ang) * L.rRing2);
            node.rotation.y = -ang;
            ring2Offset.add(node);
        }
        node2Geo.dispose();
    }

    // --- 4. Sockets & Colliders ---
    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_orb_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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