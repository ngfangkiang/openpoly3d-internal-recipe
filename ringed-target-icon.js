// Asset: ringed_target_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'ringed_target_icon',
    name: 'Ringed Target Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'target_reticle'],
    sceneTags: ['ui', 'icon', 'target', 'bullseye', 'kpi', 'goal', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_saas', options: ['crimson_saas', 'cobalt_pro', 'amber_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.04 },
        ringCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson SaaS Bullseye',
            values: { colorway: 'crimson_saas', accentColor: '', extrudeDepth: 0.18, ringCount: 3, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cobalt Icon',
            values: { colorway: 'cobalt_pro', accentColor: '', extrudeDepth: 0.14, ringCount: 2, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Gold Milestone',
            values: { colorway: 'amber_gold', accentColor: '', extrudeDepth: 0.26, ringCount: 4, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Target',
            values: { colorway: 'crimson_saas', accentColor: '#00E5FF', extrudeDepth: 0.22, ringCount: 3, hasPedestal: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Standalone Quad-Ring',
            values: { colorway: 'cobalt_pro', accentColor: '#FF9E2C', extrudeDepth: 0.20, ringCount: 4, hasPedestal: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['kpi_bar_chart_icon', 'trophy_milestone_icon', 'rocket_launch_icon', 'shield_verified_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_saas', 'cobalt_pro', 'amber_gold'], 'crimson_saas');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const ringCount = clampInt(options.ringCount, 2, 4, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, ringCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        crimson_saas: { primary: '#D93B4B', cream: '#F6F0E6', metal: '#B8C4D0', plinth: '#252A34', dart: '#2F6FD6', glow: '#FF3B6B' },
        cobalt_pro: { primary: '#2F6FD6', cream: '#EEF4FA', metal: '#C4CFD9', plinth: '#222832', dart: '#FF9E2C', glow: '#00E5FF' },
        amber_gold: { primary: '#D9822B', cream: '#FFF6E5', metal: '#D4A24C', plinth: '#2B2420', dart: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_saas;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.16 * S : 0;
    const stemH = hasPedestal ? 0.18 * S : 0;
    const rTarget = 0.36 * S;
    const targetY = hasPedestal ? (plinthH + stemH + rTarget - 0.02 * S) : (rTarget + 0.04 * S);

    const L = strictLayout({
        S,
        ringCount,
        plinthW: 0.72 * S,
        plinthH,
        plinthD: 0.54 * S,
        stemH,
        rTarget,
        targetD: extrudeDepth * S,
        targetY,
        rOrbitOuter: rTarget + 0.11 * S,
        rOrbitInner: rTarget + 0.065 * S,
        rCore: 0.068 * S
    });

    const matPrimary = makeMat('mat_target_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.62
    });
    const matCream = makeMat('mat_target_cream', 'cloth_accent', {
        color: pal.cream, roughness: 0.46, metalness: 0.04, hdrClearcoat: 0.38
    });
    const matMetal = makeMat('mat_target_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_target_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matDart = makeMat('mat_target_dart', 'primary_surface', {
        color: pal.dart, roughness: 0.30, metalness: 0.12, hdrClearcoat: 0.70
    });
    const matGlass = makeMat('mat_target_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_target_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_saas;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_target_primary) matByName.mat_target_primary.color.set(p.primary);
        if (matByName.mat_target_cream) matByName.mat_target_cream.color.set(p.cream);
        if (matByName.mat_target_metal) matByName.mat_target_metal.color.set(p.metal);
        if (matByName.mat_target_plinth) matByName.mat_target_plinth.color.set(p.plinth);
        if (matByName.mat_target_dart) matByName.mat_target_dart.color.set(p.dart);
        if (matByName.mat_target_glow) {
            matByName.mat_target_glow.color.set(g);
            setDayEmissive(matByName.mat_target_glow, g, 0.32);
            setNightEmissive(matByName.mat_target_glow, g, 1.45);
        }
    });

    // --- 1. Pedestal & Telemetry Plaque (or Standalone Cradle Foot) ---
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'target_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthTier = makeMesh(
            'target_plinth_deck',
            makeRoundedBox(L.plinthW - 0.07 * S, 0.026 * S, L.plinthD - 0.07 * S, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        );
        plinthTier.position.set(0, L.plinthH + 0.008 * S, 0);
        animGroup.add(plinthTier);

        const footGeo = makeRoundedBox(0.105 * S, 0.026 * S, 0.105 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`target_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'target_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_target_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121721';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(62, h * 0.5, 26, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.arc(62, h * 0.5, 10, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('TARGET KPI', 112, h * 0.38, w - 136);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('LOCK 100.0%', 112, h * 0.72, w - 136);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('target_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stem = makeMesh('target_pedestal_stem', makeRoundedBox(0.12 * S, L.stemH + 0.04 * S, 0.12 * S, 0.024 * S, 2, 2.5), matMetal);
        stem.position.set(0, L.plinthH + L.stemH * 0.5 + 0.01 * S, 0);
        animGroup.add(stem);

        const collarGeo = makeRoundedBox(0.20 * S, 0.034 * S, 0.20 * S, 0.014 * S, 2, roleProfile.smoothness);
        const stemCollarBot = makeMesh('target_stem_collar_bot', collarGeo, matCream);
        stemCollarBot.position.set(0, L.plinthH + 0.028 * S, 0);
        const stemCollarTop = makeMesh('target_stem_collar_top', collarGeo, matCream);
        stemCollarTop.position.set(0, L.plinthH + L.stemH - 0.01 * S, 0);
        animGroup.add(stemCollarBot, stemCollarTop);
        collarGeo.dispose();
    } else {
        const cradleFoot = markNamedPart(makeMesh(
            'target_standalone_foot',
            makeRoundedBox(0.30 * S, 0.068 * S, L.targetD * 1.15, 0.020 * S, 2, 2.5),
            matPlinth
        ));
        cradleFoot.position.set(0, L.targetY - L.rTarget - 0.01 * S, 0);
        animGroup.add(cradleFoot);
    }

    // --- 2. Primary Sculpted Target Disc Chassis (Watertight Lathe) ---
    const halfD = L.targetD * 0.5;
    const discProfile = [
        [0, -halfD],
        [L.rTarget * 0.88, -halfD],
        [L.rTarget * 0.96, -halfD * 0.78],
        [L.rTarget, -halfD * 0.42],
        [L.rTarget, halfD * 0.42],
        [L.rTarget * 0.96, halfD * 0.78],
        [L.rTarget * 0.88, halfD],
        [0, halfD]
    ];
    const discGeo = makeLatheProfile(discProfile, 36);
    const targetChassis = markNamedPart(makeMesh('target_body_chassis', discGeo, matPlinth));
    targetChassis.rotation.x = Math.PI * 0.5;
    targetChassis.position.set(0, L.targetY, 0);
    animGroup.add(targetChassis);

    const outerBezelGeo = new THREE.TorusGeometry(L.rTarget * 0.96, 0.026 * S, 10, 36);
    const outerBezel = markNamedPart(makeMesh('target_outer_bezel', outerBezelGeo, matMetal));
    outerBezel.position.set(0, L.targetY, halfD * 0.52);
    animGroup.add(outerBezel);
    outerBezelGeo.dispose();

    const rearBezelGeo = new THREE.TorusGeometry(L.rTarget * 0.95, 0.020 * S, 8, 32);
    const rearBezel = makeMesh('target_rear_bezel', rearBezelGeo, matMetal);
    rearBezel.position.set(0, L.targetY, -halfD * 0.55);
    animGroup.add(rearBezel);
    rearBezelGeo.dispose();

    // --- 3. Stepped Concentric Target Rings (Structure Knob: ringCount 2..4) ---
    const rMaxBand = L.rTarget * 0.86;
    const rMinBand = L.rCore * 1.45;
    const bandStep = (rMaxBand - rMinBand) / L.ringCount;
    for (let i = 0; i < L.ringCount; i++) {
        const rOuterBand = rMaxBand - i * bandStep;
        const rInnerBand = Math.max(rMinBand * 0.88, rOuterBand - bandStep * 0.92);
        const rMid = (rOuterBand + rInnerBand) * 0.5;
        const tubeR = Math.max(0.014 * S, (rOuterBand - rInnerBand) * 0.46);
        const ringZ = halfD + 0.008 * S + i * 0.011 * S;
        const ringMat = i % 2 === 0 ? matPrimary : matCream;
        const ringGeo = new THREE.TorusGeometry(rMid, tubeR, 12, 36);
        const ringMesh = markNamedPart(makeMesh(`target_concentric_ring_${i + 1}`, ringGeo, ringMat));
        ringMesh.scale.set(1, 1, 0.62);
        ringMesh.position.set(0, L.targetY, ringZ);
        animGroup.add(ringMesh);
        ringGeo.dispose();
    }

    // Front protective acrylic lens ring
    const lensRingGeo = new THREE.TorusGeometry(L.rTarget * 0.89, 0.012 * S, 8, 32);
    const lensRing = makeMesh('target_acrylic_halo', lensRingGeo, matGlass, false);
    lensRing.position.set(0, L.targetY, halfD + 0.022 * S);
    animGroup.add(lensRing);
    lensRingGeo.dispose();

    // 4 Cardinal Reticle Ticks & 4 Diagonal Bezel Rivets
    const tickGeo = makeRoundedBox(0.044 * S, 0.105 * S, 0.046 * S, 0.012 * S, 2, roleProfile.smoothness);
    const cardinalAngles = [
        ['n', 0],
        ['e', -Math.PI * 0.5],
        ['s', Math.PI],
        ['w', Math.PI * 0.5]
    ];
    for (const [dirTag, ang] of cardinalAngles) {
        const tick = makeMesh(`target_reticle_tick_${dirTag}`, tickGeo, matMetal);
        const rTick = L.rTarget * 0.95;
        tick.position.set(-Math.sin(ang) * rTick, L.targetY + Math.cos(ang) * rTick, halfD * 0.68);
        tick.rotation.z = ang;
        animGroup.add(tick);
    }
    tickGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const rivet = makeMesh(`target_bezel_rivet_${i + 1}`, rivetGeo, matCream);
        rivet.position.set(
            Math.cos(ang) * (L.rTarget * 0.96),
            L.targetY + Math.sin(ang) * (L.rTarget * 0.96),
            halfD * 0.68 + 0.016 * S
        );
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // --- 4. Energy Bullseye Core Pivot (`core_pivot`) ---
    const coreZ = halfD + 0.016 * S + L.ringCount * 0.011 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.targetY, coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
    }));

    const bullseyeDiskGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rCore * 1.15, -0.018 * S],
        [L.rCore * 1.18, 0.006 * S],
        [L.rCore * 0.92, 0.022 * S],
        [0, 0.026 * S]
    ], 24);
    const bullseyeDisk = markNamedPart(makeMesh('target_bullseye_pad', bullseyeDiskGeo, matPrimary));
    bullseyeDisk.rotation.x = Math.PI * 0.5;
    corePivot.add(bullseyeDisk);

    const coreGem = makeMesh(
        'target_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.62, 0))),
        matGlow,
        false
    );
    coreGem.position.set(0, 0, 0.028 * S);
    corePivot.add(coreGem);

    const pinGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const pin = makeMesh(`target_core_pin_${i + 1}`, pinGeo, matMetal);
        pin.position.set(-Math.sin(ang) * (L.rCore * 1.24), Math.cos(ang) * (L.rCore * 1.24), 0.012 * S);
        pin.rotation.z = ang;
        corePivot.add(pin);
    }
    pinGeo.dispose();

    // --- 5. Hero Asymmetric Stylized Dart Embedded in Bullseye ---
    const dartGroup = makeGroup('target_hero_dart');
    dartGroup.position.set(0, L.targetY, coreZ + 0.008 * S);
    dartGroup.rotation.set(-0.34, 0.30, -0.14);
    animGroup.add(dartGroup);

    const dartShaftGeo = makeLatheProfile([
        [0, -0.035 * S],
        [0.010 * S, -0.020 * S],
        [0.016 * S, 0.060 * S],
        [0.024 * S, 0.240 * S],
        [0.020 * S, 0.360 * S],
        [0, 0.380 * S]
    ], 16);
    const dartShaft = markNamedPart(makeMesh('target_dart_shaft', dartShaftGeo, matMetal));
    dartShaft.rotation.x = Math.PI * 0.5;
    dartGroup.add(dartShaft);

    const dartCollarGeo = new THREE.TorusGeometry(0.025 * S, 0.009 * S, 8, 16);
    const dartCollar = makeMesh('target_dart_collar', dartCollarGeo, matDart);
    dartCollar.position.set(0, 0, 0.14 * S);
    dartGroup.add(dartCollar);
    dartCollarGeo.dispose();

    const dartNockGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
    const dartNock = makeMesh('target_dart_nock', dartNockGeo, matGlow, false);
    dartNock.position.set(0, 0, 0.375 * S);
    dartGroup.add(dartNock);
    dartNockGeo.dispose();

    const finPoints = [
        [0.012 * S, 0.24 * S],
        [0.095 * S, 0.31 * S],
        [0.085 * S, 0.39 * S],
        [0.012 * S, 0.36 * S]
    ];
    const finGeo = makeBeveledExtrude(finPoints, 0.014 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });
    for (let i = 0; i < 3; i++) {
        const finHolder = makeGroup(`target_dart_fin_holder_${i + 1}`);
        finHolder.rotation.z = (i * Math.PI * 2) / 3 + 0.35;
        const finMesh = makeMesh(`target_dart_fin_${i + 1}`, finGeo, matDart);
        finMesh.rotation.y = Math.PI * 0.5;
        finHolder.add(finMesh);
        dartGroup.add(finHolder);
    }
    finGeo.dispose();

    // --- 6. Rear 3/4 Structural Detail & Circular Spec Medallion ---
    const rearPanel = makeMesh(
        'target_rear_recess',
        makeRecessedPanel(L.rTarget * 1.05, L.rTarget * 1.05, 0.036 * S, 0.030 * S, 0.022 * S, 0.006 * S),
        matPlinth
    );
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.targetY, -halfD - 0.004 * S);
    animGroup.add(rearPanel);

    const rearHubGeo = makeLatheProfile([
        [0, -0.028 * S],
        [0.115 * S, -0.028 * S],
        [0.125 * S, 0.006 * S],
        [0.105 * S, 0.026 * S],
        [0, 0.026 * S]
    ], 24);
    const rearHub = markNamedPart(makeMesh('target_rear_hub', rearHubGeo, matMetal));
    rearHub.rotation.x = -Math.PI * 0.5;
    rearHub.position.set(0, L.targetY, -halfD - 0.014 * S);
    animGroup.add(rearHub);

    const rearRibGeo = makeRoundedBox(0.030 * S, L.rTarget * 0.52, 0.024 * S, 0.006 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const rib = makeMesh(`target_rear_rib_${i + 1}`, rearRibGeo, matMetal);
        rib.position.set(
            Math.cos(ang) * (L.rTarget * 0.44),
            L.targetY + Math.sin(ang) * (L.rTarget * 0.44),
            -halfD - 0.006 * S
        );
        rib.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    const matRearBadge = makeCanvasDecal('mat_target_rear_badge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181E29';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D', cx, cy - 22, w * 0.72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('MK-I', cx, cy + 28, w * 0.72);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    mountSurfaceDecal('target_rear_spec_decal', rearHub, matRearBadge, [0.165 * S, 0.165 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // --- 7. Orbiting Precision Gimbal Rings (`ring_1_pivot`, `ring_2_pivot`) ---
    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.targetY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.38, 0, 0.24] });
    const orbit1Geo = new THREE.TorusGeometry(L.rOrbitOuter, 0.018 * S, 10, 36);
    ring1Offset.add(makeMesh('target_orbit_ring_1', orbit1Geo, matMetal));
    orbit1Geo.dispose();

    const orbNodeGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    for (const [idx, sx] of [-1, 1].entries()) {
        const orbNode = markNamedPart(makeMesh(`orb_${idx + 1}`, orbNodeGeo, matGlow, false));
        orbNode.position.set(sx * L.rOrbitOuter, 0, 0);
        ring1Offset.add(orbNode);
    }
    orbNodeGeo.dispose();

    if (L.ringCount >= 3) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.targetY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.46, 0.30, -0.18] });
        const orbit2Geo = new THREE.TorusGeometry(L.rOrbitInner, 0.011 * S, 8, 32);
        ring2Offset.add(makeMesh('target_orbit_ring_2', orbit2Geo, matCream));
        orbit2Geo.dispose();

        const pipGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4);
        for (const [idx, sy] of [-1, 1].entries()) {
            const pip = makeMesh(`target_orbit_pip_${idx + 1}`, pipGeo, matPrimary);
            pip.position.set(0, sy * L.rOrbitInner, 0);
            ring2Offset.add(pip);
        }
        pipGeo.dispose();
    }

    // --- 8. Standard Socket & Analytical Collider ---
    addSocket('label_anchor', animGroup, [0, L.targetY + L.rTarget + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_target_main', type: 'box', parentNode: animGroup, layer: 'prop'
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