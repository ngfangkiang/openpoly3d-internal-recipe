// Asset: armored_suit_upgrade_token | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Armored Suit Upgrade Token (powerup_relic / scifi_trooper)
// Hierarchy: anim_root -> core_pivot (energy_core) + ring_1_pivot (vfx_spinner)

export const meta = {
    id: 'armored_suit_upgrade_token',
    name: 'Armored Suit Upgrade Token',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_token', 'suit_upgrade'],
    sceneTags: ['token', 'upgrade', 'armor', 'scifi', 'powerup', 'pickup', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tier: { type: 'select', group: 'style', default: 'mk3_epic', options: ['mk1_standard', 'mk2_tactical', 'mk3_epic', 'mk4_apex'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tokenHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.54, step: 0.04 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasArmorWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mk.III Aegis Core',
            values: { tier: 'mk3_epic', accentColor: '', tokenHeight: 0.42, hasOrbitRing: true, hasArmorWings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mk.I Field Chip',
            values: { tier: 'mk1_standard', accentColor: '', tokenHeight: 0.34, hasOrbitRing: false, hasArmorWings: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Mk.IV Apex Overdrive',
            values: { tier: 'mk4_apex', accentColor: '', tokenHeight: 0.54, hasOrbitRing: true, hasArmorWings: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Overcharged Night Surge',
            values: { tier: 'mk3_epic', accentColor: '#00E5FF', tokenHeight: 0.44, hasOrbitRing: true, hasArmorWings: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Mk.II Winged Crest',
            values: { tier: 'mk2_tactical', accentColor: '#FF9E2C', tokenHeight: 0.40, hasOrbitRing: false, hasArmorWings: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['energy_shield_cell', 'exo_thruster_module', 'tactical_med_stim', 'cyber_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tier = pick(options.tier, ['mk1_standard', 'mk2_tactical', 'mk3_epic', 'mk4_apex'], 'mk3_epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tokenHeight = clamp(options.tokenHeight, 0.34, 0.54, 0.42);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasArmorWings = options.hasArmorWings !== undefined ? Boolean(options.hasArmorWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ tier, accentColor, tokenHeight, hasOrbitRing, hasArmorWings, nightMode, scale: S });

    const TIER_RARITY = {
        mk1_standard: 'uncommon',
        mk2_tactical: 'rare',
        mk3_epic: 'epic',
        mk4_apex: 'legendary'
    };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: TIER_RARITY[tier] || 'epic',
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        mk1_standard: { armor: '#4E5B6E', metal: '#B8C4D0', trim: '#2E343D', glow: '#38BDF8', code: 'MK-I' },
        mk2_tactical: { armor: '#3B5E4C', metal: '#C6CED8', trim: '#2A312D', glow: '#FF9E2C', code: 'MK-II' },
        mk3_epic: { armor: '#2F5FA8', metal: '#D4A24C', trim: '#262C36', glow: '#00E5FF', code: 'MK-III' },
        mk4_apex: { armor: '#A82E42', metal: '#E6B84C', trim: '#25232A', glow: '#FF3B6B', code: 'MK-IV' }
    };
    const pal = PALETTES[tier] || PALETTES.mk3_epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hScale = tokenHeight / 0.42;
    const rMedallionBase = 0.132 * S * Math.pow(hScale, 0.72);
    const wingReachX = hasArmorWings ? rMedallionBase * 1.38 : rMedallionBase * 1.04;
    const maxBodyOuterR = Math.max(wingReachX, rMedallionBase * 1.18);

    const L = strictLayout({
        S,
        hScale,
        plinthH: 0.044 * S,
        rPlinth: 0.138 * S,
        collarH: 0.032 * S,
        rCollar: 0.082 * S,
        footH: 0.018 * S,
        rMedallion: rMedallionBase,
        medallionD: 0.056 * S,
        rAperture: rMedallionBase * 0.56,
        rCore: rMedallionBase * 0.38,
        coreY: 0.044 * S + 0.032 * S + rMedallionBase * 1.04,
        browW: rMedallionBase * 1.12,
        browH: 0.046 * S,
        browD: 0.068 * S,
        chinW: rMedallionBase * 0.72,
        chinH: 0.036 * S,
        chinD: 0.064 * S,
        wingReachX,
        maxBodyOuterR,
        rRingInner: maxBodyOuterR + 0.032 * S,
        rRingOuter: maxBodyOuterR + 0.050 * S,
        ringThick: 0.015 * S
    });

    const matArmor = makeMat('mat_token_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.16,
        hdrMetalness: 0.34,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRubber = makeMat('mat_token_rubber', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_token_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matRing = makeMat('mat_token_ring', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matCore = makeMat('mat_token_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_token_glass', 'glass_clear', {
        color: '#D8F5FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const decalFrontMat = makeCanvasDecal('mat_token_decal_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#18202B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.62);
        ctx.lineTo(w * 0.30, h * 0.32);
        ctx.lineTo(w * 0.42, h * 0.62);
        ctx.lineTo(w * 0.35, h * 0.62);
        ctx.lineTo(w * 0.30, h * 0.47);
        ctx.lineTo(w * 0.25, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F2F7FF';
        ctx.font = `bold ${Math.round(h * 0.34)}px monospace`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.47, h * 0.48, w * 0.42);
        ctx.fillStyle = pal.metal;
        ctx.fillRect(w * 0.47, h * 0.70, w * 0.38, h * 0.08);
    }, {
        width: 512,
        height: 256,
        roughness: 0.34,
        metalness: 0.10,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    const decalRearMat = makeCanvasDecal('mat_token_decal_rear', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1C222B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA8B8';
        ctx.lineWidth = Math.round(w * 0.035);
        ctx.strokeRect(w * 0.06, h * 0.10, w * 0.88, h * 0.80);
        ctx.fillStyle = '#D8E3F0';
        ctx.font = `bold ${Math.round(h * 0.28)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EXO-SUIT MOD', w * 0.50, h * 0.38, w * 0.78);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i < 4 ? glowHex : '#485464';
            ctx.fillRect(w * (0.16 + i * 0.12), h * 0.60, w * 0.09, h * 0.16);
        }
    }, {
        width: 512,
        height: 256,
        roughness: 0.42,
        metalness: 0.08
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.tier] || PALETTES.mk3_epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_token_armor) matByName.mat_token_armor.color.set(p.armor);
        if (matByName.mat_token_rubber) matByName.mat_token_rubber.color.set(p.trim);
        if (matByName.mat_token_metal) matByName.mat_token_metal.color.set(p.metal);
        if (matByName.mat_token_ring) matByName.mat_token_ring.color.set(p.metal);
        if (matByName.mat_token_core) {
            matByName.mat_token_core.color.set(g);
            setDayEmissive(matByName.mat_token_core, g, 0.42);
            setNightEmissive(matByName.mat_token_core, g, 1.55);
        }
        if (matByName.mat_token_decal_front) {
            setDayEmissive(matByName.mat_token_decal_front, g, 0.18);
            setNightEmissive(matByName.mat_token_decal_front, g, 0.65);
        }
    });

    const hexPoints = (radius, cw = false) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const idx = cw ? (5 - i) : i;
            const ang = (idx * Math.PI) / 3 + Math.PI / 6;
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPoints(L.rPlinth), L.plinthH, 0.008 * S, {
        axis: 'y',
        cornerRadius: 0.016 * S,
        cornerSegments: 2,
        bevelSegments: 2
    }));
    const plinthMesh = markNamedPart(makeMesh('token_plinth_base', plinthGeo, matRubber));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.036 * S, L.footH, 0.026 * S, 0.005 * S, 1, 2.3);
    const boltGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.007 * S], [0.006 * S, 0.010 * S], [0, 0.010 * S]
    ], 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + Math.PI / 6;
        const c = Math.cos(ang), s = Math.sin(ang);
        const foot = makeMesh(`token_dock_foot_${i + 1}`, footGeo, matArmor);
        foot.position.set(c * (L.rPlinth - 0.006 * S), L.footH * 0.5, s * (L.rPlinth - 0.006 * S));
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);

        const bolt = makeMesh(`token_plinth_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(c * (L.rPlinth * 0.78), L.plinthH - 0.002 * S, s * (L.rPlinth * 0.78));
        animGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.008 * S],
        [L.rCollar * 1.12, L.plinthH - 0.008 * S],
        [L.rCollar * 1.06, L.plinthH + L.collarH * 0.55],
        [L.rCollar * 0.86, L.plinthH + L.collarH],
        [0, L.plinthH + L.collarH]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('token_plinth_collar', collarGeo, matMetal)));
    collarGeo.dispose();

    const shieldOuter = [
        [0, L.rMedallion * 1.04],
        [-L.rMedallion * 0.90, L.rMedallion * 0.50],
        [-L.rMedallion * 0.86, -L.rMedallion * 0.44],
        [0, -L.rMedallion * 1.00],
        [L.rMedallion * 0.86, -L.rMedallion * 0.44],
        [L.rMedallion * 0.90, L.rMedallion * 0.50]
    ];
    const shieldHole = hexPoints(L.rAperture, true);
    const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldOuter, L.medallionD, 0.009 * S, {
        axis: 'z',
        cornerRadius: 0.016 * S,
        cornerSegments: 2,
        bevelSegments: 2,
        holes: [shieldHole]
    }));
    const chassisMesh = markNamedPart(makeMesh('token_chassis_frame', chassisGeo, matArmor));
    chassisMesh.position.set(0, L.coreY, 0);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    const bezelOuter = hexPoints(L.rAperture + 0.022 * S, false);
    const bezelHole = hexPoints(L.rAperture + 0.002 * S, true);
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelOuter, 0.016 * S, 0.004 * S, {
        axis: 'z',
        cornerRadius: 0.006 * S,
        cornerSegments: 1,
        bevelSegments: 2,
        holes: [bezelHole]
    }));
    for (const [tag, zSign] of [['front', 1], ['rear', -1]]) {
        const bezel = makeMesh(`token_${tag}_bezel`, bezelGeo, matMetal);
        bezel.position.set(0, L.coreY, zSign * (L.medallionD * 0.5 + 0.003 * S));
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.browW, L.browH, L.browD, 0.010 * S, 2, 2.35));
    const browMesh = markNamedPart(makeMesh('token_brow_crest', browGeo, matRubber));
    browMesh.position.set(0, L.coreY + L.rMedallion * 0.88, 0);
    animGroup.add(browMesh);
    browGeo.dispose();

    mountSurfaceDecal('token_front_telemetry_decal', browMesh, decalFrontMat, [L.browW * 0.78, L.browH * 0.68], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('token_rear_telemetry_decal', browMesh, decalRearMat, [L.browW * 0.78, L.browH * 0.68], {
        face: '-z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const antennaGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.007 * S, 0.032 * S], [0.004 * S, 0.044 * S], [0, 0.046 * S]
    ], 8);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const ant = makeMesh(`token_antenna_${side}`, antennaGeo, matMetal);
        ant.position.set(sgn * L.browW * 0.34, L.coreY + L.rMedallion * 0.88 + L.browH * 0.42, 0);
        ant.rotation.z = -sgn * 0.14;
        animGroup.add(ant);
    }
    antennaGeo.dispose();

    const chinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chinW, L.chinH, L.chinD, 0.008 * S, 2, 2.3));
    const chinMesh = makeMesh('token_chin_latch', chinGeo, matRubber);
    chinMesh.position.set(0, L.coreY - L.rMedallion * 0.88, 0);
    animGroup.add(chinMesh);
    chinGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        makeStrutBetween(
            `token_mount_strut_${side}`,
            [sgn * L.rCollar * 0.72, L.plinthH + L.collarH * 0.45, 0],
            [sgn * L.rMedallion * 0.56, L.coreY - L.rMedallion * 0.54, 0],
            [0.014 * S, 0.011 * S],
            matMetal,
            { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.1 }
    });
    const rawCrystalGeo = new THREE.OctahedronGeometry(L.rCore, 0);
    rawCrystalGeo.scale(0.86, 1.18, 0.86);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo));
    corePivot.add(markNamedPart(makeMesh('token_core_crystal', crystalGeo, matCore, false)));
    crystalGeo.dispose();

    const coreBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCore * 0.90, -0.007 * S], [L.rCore * 1.06, -0.004 * S],
        [L.rCore * 1.06, 0.004 * S], [L.rCore * 0.90, 0.007 * S]
    ], 12));
    corePivot.add(makeMesh('token_core_equator_band', coreBandGeo, matMetal));
    coreBandGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, 0.014 * S], [L.rAperture * 0.62, 0.011 * S], [L.rAperture * 0.96, 0.002 * S],
        [L.rAperture * 0.96, 0], [0, 0]
    ], 14);
    for (const [tag, zSign] of [['front', 1], ['rear', -1]]) {
        const lens = makeMesh(`token_lens_${tag}`, lensGeo, matGlass, false);
        lens.position.set(0, L.coreY, zSign * (L.medallionD * 0.5 + 0.006 * S));
        lens.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(lens);
    }
    lensGeo.dispose();

    if (hasArmorWings) {
        const wingPts = [
            [0, -0.056 * S],
            [0.058 * S, -0.032 * S],
            [0.068 * S, 0.044 * S],
            [0.022 * S, 0.072 * S],
            [0, 0.050 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.028 * S, 0.005 * S, {
            axis: 'z',
            cornerRadius: 0.008 * S,
            cornerSegments: 1,
            bevelSegments: 2
        }));
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.040 * S, 0.005 * S, 1, 2.3));
        const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.046 * S, 8);
        pinGeo.rotateX(Math.PI * 0.5);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const wing = markNamedPart(makeMesh(`token_armor_wing_${side}`, wingGeo, matArmor));
            wing.position.set(sgn * (L.rMedallion * 0.80), L.coreY + 0.008 * S, 0);
            if (sgn < 0) wing.rotation.y = Math.PI;
            animGroup.add(wing);

            const clasp = makeMesh(`token_wing_clasp_${side}`, claspGeo, matMetal);
            clasp.position.set(sgn * (L.rMedallion * 0.84), L.coreY + 0.008 * S, 0);
            animGroup.add(clasp);

            const pin = makeMesh(`token_wing_pin_${side}`, pinGeo, matRubber);
            pin.position.set(sgn * (L.rMedallion * 0.86), L.coreY + 0.008 * S, 0);
            animGroup.add(pin);
        }
        wingGeo.dispose();
        claspGeo.dispose();
        pinGeo.dispose();
    }

    if (hasOrbitRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', [0.26, 0, 0.20]);

        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRingInner, -L.ringThick * 0.5],
            [L.rRingOuter, -L.ringThick * 0.35],
            [L.rRingOuter, L.ringThick * 0.35],
            [L.rRingInner, L.ringThick * 0.5],
            [L.rRingInner, -L.ringThick * 0.5]
        ], 28));
        ringOffset.add(markNamedPart(makeMesh('token_orbit_ring', ringGeo, matRing)));
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.026 * S, 0.005 * S, 1, 2.3));
        const pipGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        const rNodeMid = (L.rRingInner + L.rRingOuter) * 0.5;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const c = Math.cos(ang), s = Math.sin(ang);
            const node = makeMesh(`token_ring_node_${i + 1}`, nodeGeo, matRubber);
            node.position.set(c * rNodeMid, 0, s * rNodeMid);
            node.rotation.y = -ang;
            ringOffset.add(node);

            const pip = makeMesh(`token_ring_pip_${i + 1}`, pipGeo, matCore, false);
            pip.position.set(c * (L.rRingOuter + 0.004 * S), 0, s * (L.rRingOuter + 0.004 * S));
            ringOffset.add(pip);
        }
        nodeGeo.dispose();
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_token_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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