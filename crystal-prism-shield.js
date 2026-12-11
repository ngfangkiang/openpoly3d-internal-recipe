// Asset: crystal_prism_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center
// Layers: Dark Backing Chassis -> Gilded Rim -> Faceted Crystal Prism -> Core Pivot -> Ergonomic Rear Harness

export const meta = {
    id: 'crystal_prism_shield',
    name: 'Crystal Prism Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'energy_core', 'arcane_barrier'],
    sceneTags: ['weapon', 'shield', 'crystal', 'prism', 'arcane', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.70, step: 0.04 },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.94, step: 0.04 },
        hasPrismSpurs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Astral Prism Aegis',
            values: { rarity: 'legendary', accentColor: '', shieldWidth: 0.56, shieldHeight: 0.78, hasPrismSpurs: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Crystal Buckler',
            values: { rarity: 'rare', accentColor: '', shieldWidth: 0.44, shieldHeight: 0.62, hasPrismSpurs: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Tower Prism Bulwark',
            values: { rarity: 'legendary', accentColor: '', shieldWidth: 0.70, shieldHeight: 0.94, hasPrismSpurs: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lunar Ward Shield',
            values: { rarity: 'epic', accentColor: '#00E5FF', shieldWidth: 0.58, shieldHeight: 0.82, hasPrismSpurs: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heater Prism Guard',
            values: { rarity: 'epic', accentColor: '#FF3B6B', shieldWidth: 0.64, shieldHeight: 0.70, hasPrismSpurs: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['crystal_prism_blade', 'arcane_aegis_staff', 'prism_knight_helm', 'crystal_shard_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldWidth = clamp(options.shieldWidth, 0.44, 0.70, 0.56);
    const shieldHeight = clamp(options.shieldHeight, 0.62, 0.94, 0.78);
    const hasPrismSpurs = options.hasPrismSpurs !== undefined ? Boolean(options.hasPrismSpurs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldWidth, shieldHeight, hasPrismSpurs, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: {
            prism: '#4DA6E8', glaze: '#A8E2FF', trim: '#B8C4D0', core: '#2E3542',
            leather: '#4E3424', cloth: '#2F5FA8', glow: '#00D4FF'
        },
        epic: {
            prism: '#7D5CE6', glaze: '#D1B3FF', trim: '#C4B6D8', core: '#282438',
            leather: '#3E2B38', cloth: '#6A329F', glow: '#C864FF'
        },
        legendary: {
            prism: '#49C6E5', glaze: '#B6F0FF', trim: '#D4A24C', core: '#2B313C',
            leather: '#5A3A22', cloth: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        w: shieldWidth * S,
        h: shieldHeight * S,
        hw: shieldWidth * 0.5 * S,
        hh: shieldHeight * 0.5 * S,
        chassisZ: 0.082 * S,
        chassisD: 0.036 * S,
        rimZ: 0.098 * S,
        rimD: 0.044 * S,
        prismZ: 0.118 * S,
        prismD: 0.030 * S,
        glazeZ: 0.132 * S,
        glazeD: 0.016 * S,
        bossY: 0.02 * S,
        bossZ: 0.156 * S,
        rBoss: Math.min(shieldWidth, shieldHeight) * 0.185 * S,
        rGrip: 0.021 * S,
        gripLen: 0.155 * S,
        rRivet: 0.013 * S,
        hasPrismSpurs
    });

    const matPrism = makeMat('mat_shield_prism', 'primary_surface', {
        color: pal.prism, roughness: 0.13, metalness: 0.24, hdrMetalness: 0.35,
        aoMode: 'cool', aoBottom: 0.74, aoTop: 1.05
    });
    const matGlaze = makeMat('mat_shield_glaze', 'glass_clear', {
        color: pal.glaze, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.48, depthWrite: false
    });
    const matTrim = makeMat('mat_shield_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.55, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_shield_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_shield_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.09, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_shield_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;

        const grad = ctx2d.createRadialGradient(cx, cy, rOuter * 0.1, cx, cy, rOuter);
        grad.addColorStop(0, '#1B2838');
        grad.addColorStop(1, pal.core);
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.90, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.024;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * rOuter * 0.72;
            const py = cy + Math.sin(ang) * rOuter * 0.72;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();

        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - rOuter * 0.56);
        ctx2d.lineTo(cx + rOuter * 0.34, cy);
        ctx2d.lineTo(cx, cy + rOuter * 0.56);
        ctx2d.lineTo(cx - rOuter * 0.34, cy);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - rOuter * 0.24);
        ctx2d.lineTo(cx + rOuter * 0.14, cy);
        ctx2d.lineTo(cx, cy + rOuter * 0.24);
        ctx2d.lineTo(cx - rOuter * 0.14, cy);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_prism) matByName.mat_shield_prism.color.set(p.prism);
        if (matByName.mat_shield_glaze) matByName.mat_shield_glaze.color.set(p.glaze);
        if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
        if (matByName.mat_shield_core) matByName.mat_shield_core.color.set(p.core);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_cloth) matByName.mat_shield_cloth.color.set(p.cloth);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.35);
            setNightEmissive(matByName.mat_shield_gem, g, 1.55);
        }
        if (matByName.mat_shield_crest) {
            setDayEmissive(matByName.mat_shield_crest, g, 0.15);
            setNightEmissive(matByName.mat_shield_crest, g, 0.85);
        }
    });

    const makeShieldOutline = (rx, ry) => [
        [0, ry],
        [rx * 0.72, ry * 0.80],
        [rx, ry * 0.22],
        [rx * 0.84, -ry * 0.36],
        [rx * 0.38, -ry * 0.78],
        [0, -ry],
        [-rx * 0.38, -ry * 0.78],
        [-rx * 0.84, -ry * 0.36],
        [-rx, ry * 0.22],
        [-rx * 0.72, ry * 0.80]
    ];

    const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeShieldOutline(L.hw * 0.94, L.hh * 0.94),
        L.chassisD, 0.010 * S, { axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2 }
    ), 0.12);
    const chassisMesh = markNamedPart(makeMesh('shield_inner_chassis', chassisGeo, matCore));
    chassisMesh.position.set(0, 0, L.chassisZ);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeShieldOutline(L.hw, L.hh),
        L.rimD, 0.014 * S, { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2 }
    ), 0.16);
    const rimMesh = markNamedPart(makeMesh('shield_outer_rim', rimGeo, matTrim));
    rimMesh.position.set(0, 0, L.rimZ);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const prismGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
        makeShieldOutline(L.hw * 0.80, L.hh * 0.80),
        L.prismD, 0.014 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
    )), 0.18);
    const prismMesh = markNamedPart(makeMesh('shield_prism_plate', prismGeo, matPrism));
    prismMesh.position.set(0, 0, L.prismZ);
    animGroup.add(prismMesh);
    prismGeo.dispose();

    const glazeGeo = makeFaceted(makeBeveledExtrude(
        makeShieldOutline(L.hw * 0.68, L.hh * 0.68),
        L.glazeD, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
    ));
    const glazeMesh = makeMesh('shield_prism_glaze', glazeGeo, matGlaze, false);
    glazeMesh.position.set(0, 0, L.glazeZ);
    animGroup.add(glazeMesh);
    glazeGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.068 * S], [0.065 * S, 0.018 * S], [0.044 * S, -0.028 * S],
        [-0.044 * S, -0.028 * S], [-0.065 * S, 0.018 * S]
    ], 0.056 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const crownMesh = markNamedPart(makeMesh('shield_crown_finial', crownGeo, matTrim));
    crownMesh.position.set(0, L.hh - 0.010 * S, L.rimZ + 0.010 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const cuspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.072 * S], [0.054 * S, -0.012 * S], [0.036 * S, 0.030 * S],
        [-0.036 * S, 0.030 * S], [-0.054 * S, -0.012 * S]
    ], 0.056 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const cuspMesh = markNamedPart(makeMesh('shield_bottom_cusp', cuspGeo, matTrim));
    cuspMesh.position.set(0, -L.hh + 0.012 * S, L.rimZ + 0.010 * S);
    animGroup.add(cuspMesh);
    cuspGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.058 * S, 0.012 * S, 2, 2.45), 0.14);
    const claspCoords = [
        ['tl', -L.hw * 0.72, L.hh * 0.74, 0.55],
        ['tr', L.hw * 0.72, L.hh * 0.74, -0.55],
        ['bl', -L.hw * 0.76, -L.hh * 0.34, -0.45],
        ['br', L.hw * 0.76, -L.hh * 0.34, 0.45]
    ];
    for (const [tag, cx, cy, rz] of claspCoords) {
        const clasp = makeMesh(`rim_clasp_${tag}`, claspGeo, matCore);
        clasp.position.set(cx, cy, L.rimZ + 0.008 * S);
        clasp.rotation.z = rz;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    for (const [tag, cx, cy] of claspCoords) {
        const rib = makeStrutBetween(
            `prism_rib_${tag}`,
            [0, L.bossY, L.prismZ + 0.016 * S],
            [cx * 0.90, cy * 0.90, L.rimZ + 0.016 * S],
            [0.015 * S, 0.011 * S],
            matTrim,
            { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
        );
        rib.castShadow = true;
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetPts = [
        [-L.hw * 0.88, L.hh * 0.22],
        [L.hw * 0.88, L.hh * 0.22],
        [-L.hw * 0.48, L.hh * 0.82],
        [L.hw * 0.48, L.hh * 0.82],
        [-L.hw * 0.42, -L.hh * 0.68],
        [L.hw * 0.42, -L.hh * 0.68]
    ];
    for (const [i, pt] of rivetPts.entries()) {
        const riv = makeMesh(`shield_rivet_${i + 1}`, rivetGeo, matTrim);
        riv.position.set(pt[0], pt[1], L.rimZ + L.rimD * 0.5 + 0.003 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const plaqueR = Math.min(L.w, L.h) * 0.115;
    const plaqueGeo = makeLatheProfile([
        [0, 0],
        [plaqueR, 0],
        [plaqueR * 0.94, 0.016 * S],
        [plaqueR * 0.82, 0.022 * S],
        [0, 0.022 * S]
    ], 18);
    plaqueGeo.rotateX(Math.PI * 0.5);
    const plaqueMesh = markNamedPart(makeMesh('shield_upper_plaque', bakeConvexEdgeHighlight(plaqueGeo, 0.12), matTrim));
    plaqueMesh.position.set(0, L.hh * 0.54, L.prismZ + L.prismD * 0.5 - 0.004 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const decalD = plaqueR * 1.48;
    mountSurfaceDecal('shield_crest_decal', plaqueMesh, crestDecalMat, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bossGeo = makeLatheProfile([
        [0, 0],
        [L.rBoss * 1.12, 0],
        [L.rBoss * 1.04, 0.020 * S],
        [L.rBoss * 0.82, 0.032 * S],
        [L.rBoss * 0.56, 0.024 * S],
        [0, 0.022 * S]
    ], 16);
    bossGeo.rotateX(Math.PI * 0.5);
    const bossMesh = markNamedPart(makeMesh('shield_boss_bezel', bakeConvexEdgeHighlight(bossGeo, 0.14), matTrim));
    bossMesh.position.set(0, L.bossY, L.prismZ + L.prismD * 0.5 - 0.004 * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.036 * S, 0.006 * S, 2, 2.4), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const claw = makeMesh(`boss_claw_${i + 1}`, clawGeo, matCore);
        claw.position.set(
            Math.cos(ang) * L.rBoss * 0.86,
            L.bossY + Math.sin(ang) * L.rBoss * 0.86,
            L.bossZ - 0.008 * S
        );
        claw.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(claw);
    }
    clawGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, L.bossZ + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = new THREE.OctahedronGeometry(L.rBoss * 0.64, 0);
    coreGeo.scale(0.86, 1.18, 0.64);
    const coreFaceted = bakeConvexEdgeHighlight(makeFaceted(coreGeo), 0.18);
    corePivot.add(makeMesh('shield_core_prism', coreFaceted, matGem, false));
    coreFaceted.dispose();

    if (L.hasPrismSpurs) {
        const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.046 * S, 0.009 * S, 2, 2.4), 0.12);
        const spurBaseGeo = new THREE.ConeGeometry(0.028 * S, 0.115 * S, 6);
        spurBaseGeo.translate(0, 0.046 * S, 0);
        const spurGeo = bakeConvexEdgeHighlight(makeFaceted(spurBaseGeo), 0.18);

        const spurSpecs = [
            ['l', -L.hw - 0.004 * S, L.hh * 0.22, Math.PI * 0.5],
            ['r', L.hw + 0.004 * S, L.hh * 0.22, -Math.PI * 0.5],
            ['top', 0, L.hh + 0.036 * S, 0],
            ['bot', 0, -L.hh - 0.038 * S, Math.PI]
        ];
        for (const [tag, sx, sy, rz] of spurSpecs) {
            const mnt = makeMesh(`prism_spur_mount_${tag}`, mountGeo, matCore);
            mnt.position.set(sx * 0.96, sy * 0.96, L.rimZ + 0.006 * S);
            mnt.rotation.z = rz;
            animGroup.add(mnt);

            const spur = makeMesh(`prism_spur_${tag}`, spurGeo, matGem, false);
            spur.position.set(sx, sy, L.rimZ + 0.008 * S);
            spur.rotation.z = rz;
            animGroup.add(spur);
        }
        mountGeo.dispose();
        spurGeo.dispose();

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bossY, L.bossZ + 0.002 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rRing = L.rBoss * 1.38;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.010 * S, 6, 24);
        ringPivot.add(makeMesh('prism_orbital_ring', bakeConvexEdgeHighlight(ringGeo, 0.14), matTrim, false));
        ringGeo.dispose();

        const chevGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.16);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const chev = makeMesh(`prism_ring_node_${i + 1}`, chevGeo, matGem, false);
            chev.position.set(Math.cos(ang) * rRing, Math.sin(ang) * rRing, 0.004 * S);
            ringPivot.add(chev);
        }
        chevGeo.dispose();
    }

    const gripHalf = L.gripLen * 0.5;
    const gripProfile = [
        [0, -gripHalf],
        [L.rGrip * 1.15, -gripHalf],
        [L.rGrip * 1.06, -gripHalf * 0.72],
        [L.rGrip * 0.94, 0],
        [L.rGrip * 1.06, gripHalf * 0.72],
        [L.rGrip * 1.15, gripHalf],
        [0, gripHalf]
    ];
    const gripGeo = makeLatheProfile(gripProfile, 12);
    const gripBar = markNamedPart(makeMesh('shield_grip_bar', gripGeo, matLeather));
    animGroup.add(gripBar);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -gripHalf * 0.78, gripHalf * 0.78, {
        turns: 4.5, samples: 40, thickness: 0.006 * S, width: 0.016 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('shield_grip_wrap', wrapGeo, matCloth));
    wrapGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rGrip * 1.32, -0.010 * S],
        [L.rGrip * 1.32, 0.010 * S], [0, 0.014 * S]
    ], 12);
    for (const [tag, sy] of [['t', gripHalf], ['b', -gripHalf]]) {
        const cap = makeMesh(`shield_grip_cap_${tag}`, bakeConvexEdgeHighlight(capGeo, 0.12), matTrim);
        cap.position.set(0, sy, 0);
        animGroup.add(cap);
        makeStrutBetween(
            `grip_strut_${tag}`,
            [0, sy, 0],
            [0, sy * 1.28, L.chassisZ],
            [0.014 * S, 0.016 * S],
            matCore,
            { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
        );
    }
    capGeo.dispose();

    const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.h * 0.64, 0.024 * S, 0.008 * S, 2, 2.4), 0.10);
    const backSpine = markNamedPart(makeMesh('shield_back_spine', backSpineGeo, matCore));
    backSpine.position.set(0, 0, L.chassisZ - L.chassisD * 0.5 - 0.004 * S);
    animGroup.add(backSpine);
    backSpineGeo.dispose();

    const padX = -L.hw * 0.44;
    const armPadGeo = makeRoundedBox(0.115 * S, 0.24 * S, 0.026 * S, 0.012 * S, 2, 2.5);
    const armPad = markNamedPart(makeMesh('shield_arm_pad', armPadGeo, matLeather));
    armPad.position.set(padX, 0, L.chassisZ - L.chassisD * 0.5 - 0.006 * S);
    animGroup.add(armPad);
    armPadGeo.dispose();

    const cushionGeo = makeRoundedBox(0.088 * S, 0.195 * S, 0.018 * S, 0.009 * S, 2, 2.5);
    const cushion = makeMesh('shield_arm_cushion', cushionGeo, matCloth);
    cushion.position.set(padX, 0, L.chassisZ - L.chassisD * 0.5 - 0.016 * S);
    animGroup.add(cushion);
    cushionGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.018 * S, 0.005 * S, 2, 2.4), 0.12);
    for (const [tag, sy] of [['upper', 0.072 * S], ['lower', -0.072 * S]]) {
        const strapPts = [
            [padX - 0.056 * S, sy, L.chassisZ - 0.008 * S],
            [padX - 0.064 * S, sy, 0.012 * S],
            [padX, sy, -0.014 * S],
            [padX + 0.064 * S, sy, 0.012 * S],
            [padX + 0.056 * S, sy, L.chassisZ - 0.008 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 18, 6, { profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`shield_strap_${tag}`, strapGeo, matLeather));
        strapGeo.dispose();

        const buckle = makeMesh(`shield_buckle_${tag}`, buckleGeo, matTrim);
        buckle.position.set(padX, sy, -0.016 * S);
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    const tasselRingGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
    const tasselRing = makeMesh('shield_tassel_ring', tasselRingGeo, matTrim);
    tasselRing.position.set(0, -L.hh * 0.72, L.chassisZ - L.chassisD * 0.5 - 0.008 * S);
    animGroup.add(tasselRing);
    tasselRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.hh * 0.72 - 0.014 * S, L.chassisZ - L.chassisD * 0.5 - 0.008 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('shield_tassel', [
        [0, 0, 0],
        [0.006 * S, -0.065 * S, -0.008 * S],
        [0.012 * S, -0.135 * S, -0.014 * S]
    ], [0.018 * S, 0.026 * S, 0.010 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, L.bossZ + 0.072 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}