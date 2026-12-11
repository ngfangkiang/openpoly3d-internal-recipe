// Asset: arena_health_orb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'arena_health_orb',
    name: 'Arena Health Orb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'health_restore', 'arena_powerup'],
    sceneTags: ['health', 'orb', 'arena', 'powerup', 'pickup', 'relic', 'healing', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbRadiusRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        ringCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasRuneClaws: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Vitality Orb',
            values: { rarity: 'epic', accentColor: '', orbRadiusRatio: 1.0, ringCount: 2, hasRuneClaws: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minor Health Sphere',
            values: { rarity: 'common', accentColor: '', orbRadiusRatio: 0.85, ringCount: 0, hasRuneClaws: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Sovereign Heart',
            values: { rarity: 'legendary', accentColor: '', orbRadiusRatio: 1.18, ringCount: 2, hasRuneClaws: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Radiant Night Pulse',
            values: { rarity: 'epic', accentColor: '#FF3B6B', orbRadiusRatio: 1.05, ringCount: 2, hasRuneClaws: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Emerald Regen Core',
            values: { rarity: 'rare', accentColor: '#2EE67B', orbRadiusRatio: 0.95, ringCount: 1, hasRuneClaws: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arena_shield_orb', 'arena_speed_boost_pad', 'arena_mana_crystal', 'arena_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal, makeOffsetGroup,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbRadiusRatio = clamp(options.orbRadiusRatio, 0.85, 1.2, 1.0);
    const ringCount = clampInt(options.ringCount, 0, 2, 2);
    const hasRuneClaws = options.hasRuneClaws !== undefined ? Boolean(options.hasRuneClaws) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, orbRadiusRatio, ringCount, hasRuneClaws, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { core: '#E0485A', cross: '#FFF6E5', metal: '#A6B4C2', stone: '#6E7682', trim: '#434B56' },
        rare: { core: '#2EE67B', cross: '#F4FFF8', metal: '#B8C4D0', stone: '#667480', trim: '#3A4652' },
        epic: { core: '#FF3B6B', cross: '#FFF6E5', metal: '#D4A24C', stone: '#6C727E', trim: '#3A414A' },
        legendary: { core: '#FF5A36', cross: '#FFF8E8', metal: '#E6B84C', stone: '#5B606C', trim: '#343842' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const rOrb = 0.126 * S * orbRadiusRatio;
    const baseH = 0.088 * S;
    const L = strictLayout({
        S,
        rBase: 0.162 * S,
        rPlinthTop: 0.126 * S,
        baseH,
        rOrb,
        orbCenterY: baseH + rOrb + 0.068 * S,
        rRing1: rOrb + 0.052 * S,
        rRing2: rOrb + 0.074 * S,
        rBadge: 0.032 * S,
        ringCount,
        hasRuneClaws
    });

    const matStone = makeMat('mat_orb_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_orb_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_orb_hardware', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRingMetal = makeMat('mat_orb_ring_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matCross = makeMat('mat_orb_cross', 'primary_surface', {
        color: pal.cross,
        roughness: 0.18,
        metalness: 0.06,
        emissive: pal.cross,
        emissiveIntensity: nightMode ? 0.55 : 0.18,
        dayEmissive: pal.cross,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.cross,
        nightEmissiveIntensity: 0.55
    });
    const matCore = makeMat('mat_orb_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_orb_glass', 'glass_clear', {
        color: '#E6F7FF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matMedallionDecal = makeCanvasDecal('mat_orb_medallion_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#2B313B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = coreHex;
        const armW = w * 0.18;
        const armL = w * 0.52;
        ctx.fillRect(cx - armW * 0.5, cy - armL * 0.5, armW, armL);
        ctx.fillRect(cx - armL * 0.5, cy - armW * 0.5, armL, armW);

        ctx.fillStyle = '#FFF6E5';
        const innerW = w * 0.08;
        const innerL = w * 0.34;
        ctx.fillRect(cx - innerW * 0.5, cy - innerL * 0.5, innerW, innerL);
        ctx.fillRect(cx - innerL * 0.5, cy - innerW * 0.5, innerL, innerW);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.25,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_orb_stone) matByName.mat_orb_stone.color.set(p.stone);
        if (matByName.mat_orb_trim) matByName.mat_orb_trim.color.set(p.trim);
        if (matByName.mat_orb_hardware) matByName.mat_orb_hardware.color.set(p.metal);
        if (matByName.mat_orb_ring_metal) matByName.mat_orb_ring_metal.color.set(p.metal);
        if (matByName.mat_orb_cross) {
            matByName.mat_orb_cross.color.set(p.cross);
            setDayEmissive(matByName.mat_orb_cross, p.cross, 0.18);
            setNightEmissive(matByName.mat_orb_cross, p.cross, 0.55);
        }
        if (matByName.mat_orb_core) {
            matByName.mat_orb_core.color.set(cHex);
            setDayEmissive(matByName.mat_orb_core, cHex, 0.42);
            setNightEmissive(matByName.mat_orb_core, cHex, 1.45);
        }
        if (matByName.mat_orb_medallion_decal) {
            setDayEmissive(matByName.mat_orb_medallion_decal, cHex, 0.12);
            setNightEmissive(matByName.mat_orb_medallion_decal, cHex, 0.55);
        }
    });

    // 1. Arena Emitter Pedestal (Grounded at y = 0)
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.022 * S],
        [L.rBase * 0.90, 0.036 * S],
        [L.rPlinthTop * 1.05, L.baseH * 0.72],
        [L.rPlinthTop, L.baseH],
        [L.rPlinthTop * 0.62, L.baseH],
        [L.rPlinthTop * 0.48, L.baseH - 0.016 * S],
        [0, L.baseH - 0.016 * S]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('plinth_stone_base', plinthGeo, matStone)));
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.014 * S],
        [L.rPlinthTop * 1.12, L.baseH - 0.014 * S],
        [L.rPlinthTop * 1.14, L.baseH + 0.008 * S],
        [L.rPlinthTop * 0.96, L.baseH + 0.016 * S],
        [L.rPlinthTop * 0.74, L.baseH + 0.006 * S],
        [0, L.baseH - 0.004 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('plinth_trim_collar', collarGeo, matTrim)));
    collarGeo.dispose();

    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.002 * S],
        [L.rPlinthTop * 0.72, L.baseH + 0.004 * S],
        [L.rPlinthTop * 0.80, L.baseH + 0.024 * S],
        [L.rPlinthTop * 0.64, L.baseH + 0.024 * S],
        [L.rPlinthTop * 0.46, L.baseH + 0.006 * S],
        [0, L.baseH + 0.004 * S]
    ], 16));
    animGroup.add(makeMesh('plinth_emitter_bowl', bowlGeo, matBrass));
    bowlGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, L.baseH + 0.005 * S],
        [L.rPlinthTop * 0.42, L.baseH + 0.005 * S],
        [L.rPlinthTop * 0.36, L.baseH + 0.018 * S],
        [0, L.baseH + 0.024 * S]
    ], 14);
    animGroup.add(makeMesh('plinth_emitter_lens', lensGeo, matCore, false));
    lensGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.068 * S, 0.008 * S, 2, 2.35));
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const foot = makeMesh(`plinth_anchor_foot_${i + 1}`, footGeo, matTrim);
        foot.position.set(c * (L.rBase * 0.88), 0.018 * S, s * (L.rBase * 0.88));
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);

        const rivet = makeMesh(`plinth_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(c * (L.rPlinthTop * 1.09), L.baseH + 0.002 * S, s * (L.rPlinthTop * 1.09));
        animGroup.add(rivet);
    }
    footGeo.dispose();
    rivetGeo.dispose();

    // Front (+Z) and Rear (-Z) Crest Medallions with Circular Decals
    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBadge * 2.0, L.rBadge * 2.0, 0.018 * S, 0.006 * S, 2, 2.6));
    const badgeFront = makeMesh('plinth_badge_front', badgeGeo, matBrass);
    badgeFront.position.set(0, L.baseH * 0.54, L.rBase * 0.86);
    animGroup.add(badgeFront);
    mountSurfaceDecal('plinth_decal_front', badgeFront, matMedallionDecal, [L.rBadge * 1.72, L.rBadge * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const badgeRear = makeMesh('plinth_badge_rear', badgeGeo, matBrass);
    badgeRear.position.set(0, L.baseH * 0.54, -L.rBase * 0.86);
    animGroup.add(badgeRear);
    mountSurfaceDecal('plinth_decal_rear', badgeRear, matMedallionDecal, [L.rBadge * 1.72, L.rBadge * 1.72], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });
    badgeGeo.dispose();

    // 2. Optional Curved Containment Claws (Evaluated strictly outside orb shell)
    if (L.hasRuneClaws) {
        const clawTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
        const clawGemGeo = new THREE.OctahedronGeometry(0.009 * S, 0);
        const evalOrbClearR = (y) => {
            const dy = y - L.orbCenterY;
            const under = Math.max(0, L.rOrb * L.rOrb - dy * dy);
            return Math.sqrt(under);
        };

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const pts = [];
            const rBaseClaw = L.rPlinthTop * 0.96;
            const y0 = L.baseH - 0.004 * S;
            const yTop = L.orbCenterY + L.rOrb * 0.24;
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const y = y0 + (yTop - y0) * t;
                const rSweep = rBaseClaw + (L.rOrb + 0.024 * S - rBaseClaw) * Math.sin(t * Math.PI * 0.68);
                const rSafe = Math.max(rSweep, evalOrbClearR(y) + 0.018 * S);
                pts.push([c * rSafe, y, s * rSafe]);
            }
            const clawGeo = makeTaperedTube(pts, [0.014 * S, 0.012 * S, 0.009 * S], 12, 6, { profile: 'strap', aspect: 1.45 });
            animGroup.add(makeMesh(`plinth_rune_claw_${i + 1}`, clawGeo, matBrass));
            clawGeo.dispose();

            const tipPos = pts[pts.length - 1];
            const tip = makeMesh(`plinth_claw_tip_${i + 1}`, clawTipGeo, matBrass);
            tip.position.set(tipPos[0], tipPos[1], tipPos[2]);
            animGroup.add(tip);

            const gem = makeMesh(`plinth_claw_gem_${i + 1}`, clawGemGeo, matCore, false);
            gem.position.set(tipPos[0] * 1.05, tipPos[1] + 0.004 * S, tipPos[2] * 1.05);
            animGroup.add(gem);
        }
        clawTipGeo.dispose();
        clawGemGeo.dispose();
    }

    // 3. Levitating Health Core Pivot (core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion.spinRpm || 16,
            spinAxis: 'y',
            bobAmpMeters: 0.016 * S,
            bobHz: 0.9
        }
    });

    const addFloatMesh = (parent, mesh) => {
        mesh.userData.allowFloat = true;
        parent.add(mesh);
        return mesh;
    };

    const crossArmW = L.rOrb * 0.34;
    const crossArmL = L.rOrb * 1.12;
    const crossDepth = L.rOrb * 0.32;
    const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossArmW, crossArmL, crossDepth, 0.012 * S, 2, 2.35));
    addFloatMesh(corePivot, markNamedPart(makeMesh('orb_health_cross_v', crossVGeo, matCross, false)));
    crossVGeo.dispose();

    const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossArmL, crossArmW, crossDepth * 0.92, 0.012 * S, 2, 2.35));
    addFloatMesh(corePivot, markNamedPart(makeMesh('orb_health_cross_h', crossHGeo, matCross, false)));
    crossHGeo.dispose();

    const heartGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rOrb * 0.44, 0)));
    addFloatMesh(corePivot, markNamedPart(makeMesh('orb_core_heart', heartGeo, matCore, false)));
    heartGeo.dispose();

    const moteGeo = new THREE.OctahedronGeometry(0.014 * S, 0);
    for (const [mi, mx, my, mz, ms] of [
        [1, 0.56, 0.44, 0.36, 1.0],
        [2, -0.52, -0.46, 0.38, 0.9],
        [3, 0.48, -0.42, -0.44, 0.85],
        [4, -0.54, 0.46, -0.34, 0.95]
    ]) {
        const mote = makeMesh(`orb_vitality_mote_${mi}`, moteGeo, matCore, false);
        mote.position.set(mx * L.rOrb, my * L.rOrb, mz * L.rOrb);
        mote.scale.setScalar(ms);
        addFloatMesh(corePivot, mote);
    }
    moteGeo.dispose();

    const glassGeo = new THREE.SphereGeometry(L.rOrb, 24, 18);
    addFloatMesh(corePivot, markNamedPart(makeMesh('orb_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const poleCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.rOrb * 0.90],
        [L.rOrb * 0.34, L.rOrb * 0.90],
        [L.rOrb * 0.40, L.rOrb * 1.00],
        [L.rOrb * 0.24, L.rOrb * 1.08],
        [0, L.rOrb * 1.12]
    ], 14));
    addFloatMesh(corePivot, makeMesh('orb_pole_cap_top', poleCapGeo, matBrass));

    const botCap = makeMesh('orb_pole_cap_bot', poleCapGeo, matBrass);
    botCap.rotation.z = Math.PI;
    addFloatMesh(corePivot, botCap);
    poleCapGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const crownGem = makeMesh('orb_crown_gem', crownGemGeo, matCore, false);
    crownGem.position.set(0, L.rOrb * 1.19, 0);
    addFloatMesh(corePivot, crownGem);
    crownGemGeo.dispose();

    // 4. Orbiting Gyroscopic Rings (ring_1_pivot, ring_2_pivot)
    const buildRingLoop = (rMajor, tubeR, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rMajor, 0, Math.sin(a) * rMajor]);
        }
        return makeTaperedTube(pts, tubeR, segs * 2, 8, { closed: true, profile: 'strap', aspect: 1.8 });
    };

    if (L.ringCount >= 1) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.34, 0, 0.22], pos: [0, 0, 0] });
        const ring1Geo = bakeConvexEdgeHighlight(buildRingLoop(L.rRing1, 0.0085 * S, 20));
        addFloatMesh(ring1Offset, markNamedPart(makeMesh('orb_gyro_ring_1', ring1Geo, matRingMetal)));
        ring1Geo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4));
        const pipGemGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const pip = makeMesh(`ring_1_node_${i + 1}`, pipGeo, matRingMetal);
            pip.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            pip.rotation.y = -a;
            addFloatMesh(ring1Offset, pip);

            const gem = makeMesh(`ring_1_gem_${i + 1}`, pipGemGeo, matCore, false);
            gem.position.set(Math.cos(a) * (L.rRing1 + 0.011 * S), 0, Math.sin(a) * (L.rRing1 + 0.011 * S));
            addFloatMesh(ring1Offset, gem);
        }
        pipGeo.dispose();
        pipGemGeo.dispose();
    }

    if (L.ringCount >= 2) {
        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -18, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.40, 0.45, -0.32], pos: [0, 0, 0] });
        const ring2Geo = bakeConvexEdgeHighlight(buildRingLoop(L.rRing2, 0.007 * S, 24));
        addFloatMesh(ring2Offset, markNamedPart(makeMesh('orb_gyro_ring_2', ring2Geo, matRingMetal)));
        ring2Geo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4));
        for (const [fi, sgn] of [[1, 1], [2, -1]]) {
            const fin = makeMesh(`ring_2_fin_${fi}`, finGeo, matRingMetal);
            fin.position.set(sgn * (L.rRing2 + 0.008 * S), 0, 0);
            addFloatMesh(ring2Offset, fin);
        }
        finGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_orb_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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