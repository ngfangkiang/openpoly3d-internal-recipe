// Asset: grenade_cannon_pod | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Tactical rotary grenade cannon pod with 360-degree yaw turret, pitched multi-barrel cluster,
// prismatic recoil slide, armored bunker plinth, and asymmetric drum magazine & rangefinder.

export const meta = {
    id: 'grenade_cannon_pod',
    name: 'Grenade Cannon Pod',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_yaw_pitch', 'recoil_cannon', 'night_beacon'],
    sceneTags: ['turret', 'cannon', 'grenade', 'pod', 'tower_defense', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'hazard_forge', 'cobalt_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBlastShieldAndRadar: { type: 'boolean', group: 'structure', default: true },
        podElevationDeg: { type: 'number', group: 'proportion', default: 12, min: 0, max: 24, step: 6 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Triple Pod Sentinel',
            values: { colorway: 'olive_tactical', accentColor: '', barrelCount: 3, hasBlastShieldAndRadar: true, podElevationDeg: 12, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Twin Light Pod',
            values: { colorway: 'cobalt_vanguard', accentColor: '', barrelCount: 2, hasBlastShieldAndRadar: false, podElevationDeg: 6, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Quad Siege Battery',
            values: { colorway: 'hazard_forge', accentColor: '', barrelCount: 4, hasBlastShieldAndRadar: true, podElevationDeg: 18, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Pod',
            values: { colorway: 'olive_tactical', accentColor: '#00E5FF', barrelCount: 3, hasBlastShieldAndRadar: true, podElevationDeg: 0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Quad Mortar',
            values: { colorway: 'hazard_forge', accentColor: '#FF9E2C', barrelCount: 4, hasBlastShieldAndRadar: false, podElevationDeg: 24, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mortar_battery_turret', 'plasma_sentry_tower', 'ammo_supply_crate', 'barricade_bunker_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'hazard_forge', 'cobalt_vanguard'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 2, 4, 3);
    const hasBlastShieldAndRadar = options.hasBlastShieldAndRadar !== undefined ? Boolean(options.hasBlastShieldAndRadar) : true;
    const podElevationDeg = clamp(options.podElevationDeg, 0, 24, 12);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasBlastShieldAndRadar, podElevationDeg, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_tactical: { armor: '#4C6648', frame: '#363D47', brass: '#D4A24C', concrete: '#6C747E', glow: '#FF9E2C' },
        hazard_forge: { armor: '#C97B2E', frame: '#323740', brass: '#C4CED8', concrete: '#5E656E', glow: '#FF3B6B' },
        cobalt_vanguard: { armor: '#355F96', frame: '#343C48', brass: '#D8B058', concrete: '#6A7380', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.12 * S,
        plinthH: 0.22 * S,
        stepH: 0.14 * S,
        rPedestalBot: 0.72 * S,
        rPedestalTop: 0.56 * S,
        pedestalH: 0.64 * S,
        slewY: 0.98 * S,
        rSlew: 0.52 * S,
        deckH: 0.22 * S,
        trunnionLocalY: 0.58 * S,
        cradleW: (barrelCount === 4 ? 0.78 : barrelCount === 3 ? 0.74 : 0.68) * S,
        cradleH: (barrelCount === 4 ? 0.64 : barrelCount === 3 ? 0.62 : 0.46) * S,
        cradleD: 0.86 * S,
        rBarrel: 0.115 * S,
        barrelLen: 0.84 * S,
        recoilStroke: 0.16 * S,
        barrelTipZ: 1.18 * S,
        rDrum: 0.20 * S,
        rBeacon: 0.055 * S,
        turretTopY: 0.82 * S
    });

    const matConcrete = makeMat('mat_pod_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_pod_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.34,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_pod_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matBrass = makeMat('mat_pod_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBarrel = makeMat('mat_pod_barrel', 'metal_hardware', {
        color: '#464F5C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_pod_rubber', 'secondary_trim', {
        color: '#242930', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matLens = makeMat('mat_pod_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_armor) matByName.mat_pod_armor.color.set(p.armor);
        if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.frame);
        if (matByName.mat_pod_brass) matByName.mat_pod_brass.color.set(p.brass);
        if (matByName.mat_pod_concrete) matByName.mat_pod_concrete.color.set(p.concrete);
        if (matByName.mat_pod_glow) {
            matByName.mat_pod_glow.color.set(g);
            setDayEmissive(matByName.mat_pod_glow, g, 0.28);
            setNightEmissive(matByName.mat_pod_glow, g, 1.55);
        }
    });

    // --- 1. Armored Octagonal Bunker Plinth & Pedestal (Static Base, strictly below slewY) ---
    const octPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    const plinthBaseGeo = makeBeveledExtrude(octPts(L.rPlinth), L.plinthH, 0.03 * S, { axis: 'y', cornerRadius: 0.05 * S, bevelSegments: 2 });
    const plinthBase = markNamedPart(makeMesh('pod_plinth_base', plinthBaseGeo, matConcrete));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthBaseGeo.dispose();

    const plinthStepGeo = makeBeveledExtrude(octPts(L.rPlinth * 0.84), L.stepH, 0.025 * S, { axis: 'y', cornerRadius: 0.04 * S, bevelSegments: 2 });
    const plinthStep = makeMesh('pod_plinth_step', plinthStepGeo, matFrame);
    plinthStep.position.set(0, L.plinthH + L.stepH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthStep);
    plinthStepGeo.dispose();

    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.20 * S, 0.44 * S, 0.035 * S, 2, 2.45));
    const footPadGeo = makeRoundedBox(0.32 * S, 0.07 * S, 0.34 * S, 0.02 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.04 * S], [0.028 * S, 0.055 * S], [0, 0.055 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const dist = L.rPlinth * 0.86;
        const ox = Math.sin(ang) * dist;
        const oz = Math.cos(ang) * dist;
        const outrigger = makeMesh(`pod_outrigger_${i + 1}`, outriggerGeo, matArmor);
        outrigger.position.set(ox, L.plinthH * 0.62, oz);
        outrigger.rotation.y = ang;
        const pad = makeMesh(`pod_foot_pad_${i + 1}`, footPadGeo, matRubber);
        pad.position.set(Math.sin(ang) * (dist + 0.08 * S), 0.035 * S, Math.cos(ang) * (dist + 0.08 * S));
        pad.rotation.y = ang;
        const bolt = makeMesh(`pod_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.sin(ang) * (dist - 0.04 * S), L.plinthH * 0.62 + 0.095 * S, Math.cos(ang) * (dist - 0.04 * S));
        animGroup.add(outrigger, pad, bolt);
    }
    outriggerGeo.dispose(); footPadGeo.dispose(); boltGeo.dispose();

    const pedBaseY = L.plinthH + L.stepH - 0.02 * S;
    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestalBot, 0],
        [L.rPedestalBot * 0.96, L.pedestalH * 0.25],
        [L.rPedestalTop * 1.05, L.pedestalH * 0.82],
        [L.rPedestalTop, L.pedestalH],
        [0, L.pedestalH]
    ], 16);
    const pedestal = markNamedPart(makeMesh('pod_pedestal_drum', pedGeo, matArmor));
    pedestal.position.set(0, pedBaseY, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const hatchGeo = makeRecessedPanel(0.46 * S, 0.34 * S, 0.14 * S, 0.048 * S, 0.065 * S, 0.015 * S);
    const accessHatch = markNamedPart(makeMesh('pod_access_hatch', hatchGeo, matFrame));
    mountOnBounds(accessHatch, pedestal, '+z', 0.045 * S, [0, -0.04 * S, 0], animGroup);
    hatchGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_pod_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h);
            ctx2d.lineTo(sx + 22, h);
            ctx2d.lineTo(sx + 62, h - 54);
            ctx2d.lineTo(sx + 40, h - 54);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.38, w * 0.84);
    }, { width: 256, height: 192, roughness: 0.45, metalness: 0.12 });
    mountSurfaceDecal('pod_hatch_stencil', accessHatch, matHazardDecal, [0.32 * S, 0.22 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.065 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const conduitBoxGeo = makeRoundedBox(0.22 * S, 0.24 * S, 0.26 * S, 0.03 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const cBox = makeMesh(`pod_power_conduit_${sgn > 0 ? 'l' : 'r'}`, conduitBoxGeo, matFrame);
        cBox.position.set(sgn * (L.rPedestalBot - 0.04 * S), pedBaseY + 0.14 * S, -0.10 * S);
        animGroup.add(cBox);
        const cablePts = [
            [sgn * (L.rPedestalBot + 0.04 * S), pedBaseY + 0.18 * S, -0.10 * S],
            [sgn * (L.rPedestalBot + 0.16 * S), pedBaseY + 0.10 * S, -0.12 * S],
            [sgn * (L.rPlinth * 0.72), L.plinthH + 0.02 * S, -0.14 * S]
        ];
        const cable = makeMesh(`pod_power_cable_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(cablePts, 0.036 * S, 10, 8), matRubber);
        animGroup.add(cable);
    }
    conduitBoxGeo.dispose();

    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rSlew, L.rSlew * 0.88, 0.48), 0.09 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewRing = markNamedPart(makeMesh('pod_slew_ring', slewGeo, matBrass));
    slewRing.position.set(0, L.slewY - 0.02 * S, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    // --- 2. Rotary Turret Yaw Assembly (360-degree Clear Sweep) ---
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretDeck = markNamedPart(makeMesh('pod_turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, L.deckH, 1.14 * S, 0.05 * S, 2, 2.45)), matArmor));
    turretDeck.position.set(0, L.deckH * 0.5 + 0.01 * S, -0.04 * S);
    turretYaw.add(turretDeck);

    const cheekPts = [
        [-0.36 * S, 0], [0.34 * S, 0], [0.24 * S, L.trunnionLocalY + 0.12 * S], [-0.22 * S, L.trunnionLocalY + 0.12 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.045 * S, bevelSegments: 2 }));
    const capGeo = makeLatheProfile([[0, 0], [0.15 * S, 0], [0.15 * S, 0.055 * S], [0.10 * S, 0.08 * S], [0, 0.08 * S]], 12);
    const cheekX = L.cradleW * 0.5 + 0.09 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`pod_trunnion_cheek_${tag}`, cheekGeo, matFrame));
        cheek.position.set(sgn * cheekX, L.deckH * 0.65, 0.02 * S);
        turretYaw.add(cheek);

        const cap = makeMesh(`pod_trunnion_cap_${tag}`, capGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (cheekX + 0.065 * S), L.trunnionLocalY, 0.04 * S);
        turretYaw.add(cap);
    }
    cheekGeo.dispose(); capGeo.dispose();

    const bustle = markNamedPart(makeMesh('pod_rear_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, 0.44 * S, 0.44 * S, 0.05 * S, 2, 2.45)), matArmor));
    bustle.position.set(0, L.deckH + 0.18 * S, -0.52 * S);
    turretYaw.add(bustle);

    const louverGeo = makeRoundedBox(0.62 * S, 0.045 * S, 0.07 * S, 0.012 * S, 1, 2.6);
    for (let lv = 0; lv < 3; lv++) {
        const louver = makeMesh(`pod_rear_louver_${lv + 1}`, louverGeo, matFrame);
        louver.position.set(0, L.deckH + 0.08 * S + lv * 0.10 * S, -0.73 * S);
        turretYaw.add(louver);
    }
    louverGeo.dispose();

    const rearCoreBay = makeMesh('pod_rear_cell_bay', makeRecessedPanel(0.32 * S, 0.14 * S, 0.08 * S, 0.03 * S, 0.04 * S, 0.01 * S, { upAxis: '+y' }), matFrame);
    rearCoreBay.position.set(-0.18 * S, L.deckH + 0.41 * S, -0.52 * S);
    const rearCoreGlow = makeMesh('pod_rear_cell_glow', makeRoundedBox(0.22 * S, 0.05 * S, 0.08 * S, 0.01 * S, 1, 2.5), matGlow, false);
    rearCoreGlow.position.set(-0.18 * S, L.deckH + 0.42 * S, -0.52 * S);
    turretYaw.add(rearCoreBay, rearCoreGlow);

    for (const sgn of [-1, 1]) {
        const chutePts = [
            [sgn * 0.36 * S, L.deckH + 0.20 * S, -0.36 * S],
            [sgn * (cheekX + 0.04 * S), L.deckH + 0.28 * S, -0.18 * S],
            [sgn * (cheekX - 0.02 * S), L.trunnionLocalY - 0.04 * S, -0.02 * S]
        ];
        const chute = makeMesh(`pod_feed_chute_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(chutePts, 0.055 * S, 10, 8, { profile: 'rect', squareness: 0.7 }), matRubber);
        turretYaw.add(chute);
    }

    // Hero Asymmetric Accent 1 (+X Left): Rotary Grenade Drum Magazine
    const drumX = cheekX + 0.24 * S;
    const drumY = L.trunnionLocalY - 0.10 * S;
    const drumZ = -0.14 * S;
    makeStrutBetween('pod_drum_bracket', [cheekX, drumY, drumZ], [drumX, drumY, drumZ], 0.048 * S, matFrame, { parent: turretYaw, embed: 0.03 * S });
    const drumGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rDrum * 0.92, -0.14 * S], [L.rDrum, -0.10 * S],
        [L.rDrum, 0.10 * S], [L.rDrum * 0.92, 0.14 * S], [0, 0.14 * S]
    ], 16);
    drumGeo.rotateX(Math.PI * 0.5);
    const ammoDrum = markNamedPart(makeMesh('pod_ammo_drum_l', drumGeo, matFrame));
    ammoDrum.position.set(drumX, drumY, drumZ);
    turretYaw.add(ammoDrum);
    drumGeo.dispose();

    const shellCapGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.04 * S], [0.032 * S, 0.075 * S], [0, 0.085 * S]], 10);
    shellCapGeo.rotateX(Math.PI * 0.5);
    for (let sc = 0; sc < 4; sc++) {
        const sa = (sc / 4) * Math.PI * 2 + Math.PI * 0.25;
        const shellCap = makeMesh(`pod_grenade_cap_${sc + 1}`, shellCapGeo, matBrass);
        shellCap.position.set(drumX + Math.cos(sa) * 0.095 * S, drumY + Math.sin(sa) * 0.095 * S, drumZ + 0.12 * S);
        turretYaw.add(shellCap);
    }
    shellCapGeo.dispose();

    // Hero Asymmetric Accent 2 (-X Right): Laser Rangefinder & Tactical Whip Antenna
    const rfX = -(cheekX + 0.18 * S);
    const rfY = L.trunnionLocalY + 0.08 * S;
    const rfZ = -0.02 * S;
    makeStrutBetween('pod_rangefinder_mount', [-cheekX, rfY, rfZ], [rfX, rfY, rfZ], 0.038 * S, matFrame, { parent: turretYaw, embed: 0.025 * S });
    const rangefinder = markNamedPart(makeMesh('pod_rangefinder_r', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.18 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matArmor));
    rangefinder.position.set(rfX, rfY, rfZ);
    const rfLens = makeMesh('pod_rangefinder_lens', makeLatheProfile([[0, 0], [0.062 * S, 0], [0.056 * S, 0.035 * S], [0, 0.042 * S]], 12), matLens, false);
    rfLens.rotation.x = Math.PI * 0.5;
    rfLens.position.set(rfX, rfY, rfZ + 0.16 * S);
    const rfLed = makeMesh('pod_rangefinder_led', new THREE.SphereGeometry(0.028 * S, 8, 8), matGlow, false);
    rfLed.position.set(rfX, rfY + 0.065 * S, rfZ + 0.16 * S);
    turretYaw.add(rangefinder, rfLens, rfLed);

    const antPts = [
        [-0.30 * S, L.deckH + 0.38 * S, -0.56 * S],
        [-0.32 * S, L.deckH + 0.72 * S, -0.60 * S],
        [-0.34 * S, L.deckH + 1.02 * S, -0.64 * S]
    ];
    const antenna = makeMesh('pod_whip_antenna', makeTaperedTube(antPts, [0.022 * S, 0.015 * S, 0.010 * S], 10, 8), matFrame);
    const beaconTip = makeMesh('pod_antenna_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false);
    beaconTip.position.set(-0.34 * S, L.deckH + 1.04 * S, -0.64 * S);
    turretYaw.add(antenna, beaconTip);

    if (hasBlastShieldAndRadar) {
        const domeBase = makeMesh('pod_radar_base', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.08 * S], [0, 0.08 * S]], 12), matFrame);
        domeBase.position.set(0.24 * S, L.deckH + 0.40 * S, -0.50 * S);
        const radarDish = markNamedPart(makeMesh('pod_radar_dish', makeLatheProfile([[0, 0], [0.15 * S, 0], [0.16 * S, 0.04 * S], [0.13 * S, 0.07 * S], [0, 0.07 * S]], 14), matBrass));
        radarDish.position.set(0.24 * S, L.deckH + 0.56 * S, -0.50 * S);
        radarDish.rotation.x = Math.PI * 0.36;
        turretYaw.add(domeBase, radarDish);
        makeStrutBetween('pod_radar_stem', [0.24 * S, L.deckH + 0.46 * S, -0.50 * S], [0.24 * S, L.deckH + 0.56 * S, -0.50 * S], 0.032 * S, matFrame, { parent: turretYaw, embed: 0.02 * S });

        const matRadarDial = makeCanvasDecal('mat_pod_radar_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#122226';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            for (const rFrac of [0.22, 0.36]) {
                ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * rFrac, 0, Math.PI * 2); ctx2d.stroke();
            }
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.28); ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
        mountSurfaceDecal('pod_radar_screen', radarDish, matRadarDial, [0.23 * S, 0.23 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: radarDish
        });
    }

    // --- 3. Pitch & Prismatic Recoil Cannon Pod ---
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0.04 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));
    const pitchRad = -THREE.MathUtils.degToRad(podElevationDeg);
    const barrelOffset = makeOffsetGroup(barrelPitch, 'barrel_pitch_offset', { rot: [pitchRad, 0, 0] });

    const cradleHousing = markNamedPart(makeMesh('pod_cradle_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.055 * S, 2, 2.4)), matArmor));
    cradleHousing.position.set(0, 0, 0.06 * S);
    barrelOffset.add(cradleHousing);

    for (const sgn of [-1, 1]) {
        const vent = makeMesh(`pod_side_vent_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.08 * S, L.cradleH * 0.48, 0.42 * S, 0.03 * S, 0.04 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        vent.position.set(sgn * (L.cradleW * 0.5 + 0.015 * S), 0, 0.06 * S);
        barrelOffset.add(vent);
    }

    const breechBlock = markNamedPart(makeMesh('pod_breech_block', makeRoundedBox(L.cradleW * 0.84, L.cradleH * 0.82, 0.20 * S, 0.04 * S, 2, 2.5), matFrame));
    breechBlock.position.set(0, 0, -L.cradleD * 0.5 + 0.01 * S);
    barrelOffset.add(breechBlock);

    const topRail = makeMesh('pod_top_sight_rail', makeRoundedBox(0.24 * S, 0.075 * S, 0.56 * S, 0.018 * S, 2, 2.5), matFrame);
    topRail.position.set(0, L.cradleH * 0.5 + 0.03 * S, 0.06 * S);
    barrelOffset.add(topRail);

    const matTopStencil = makeCanvasDecal('mat_pod_top_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#EEF4FA';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRN-04', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08 });
    mountSurfaceDecal('pod_top_decal', cradleHousing, matTopStencil, [0.46 * S, 0.22 * S], {
        face: '+y', offsetUV: [0, 0.22 * S], surfaceOffset: 0.006 * S, parent: barrelOffset
    });

    const damperGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.52 * S], [0.034 * S, 0.52 * S], [0.034 * S, 0.72 * S], [0, 0.72 * S]], 10);
    damperGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const damper = makeMesh(`pod_recoil_damper_${sgn > 0 ? 'l' : 'r'}`, damperGeo, matBrass);
        damper.position.set(sgn * (L.cradleW * 0.30), -(L.cradleH * 0.5 + 0.02 * S), -0.14 * S);
        barrelOffset.add(damper);
    }
    damperGeo.dispose();

    if (hasBlastShieldAndRadar) {
        const shieldPts = [
            [-0.14 * S, -L.cradleH * 0.52], [0.16 * S, -L.cradleH * 0.44],
            [0.12 * S, L.cradleH * 0.52], [-0.14 * S, L.cradleH * 0.46]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.08 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.03 * S, bevelSegments: 2 }));
        for (const sgn of [-1, 1]) {
            const shield = markNamedPart(makeMesh(`pod_blast_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor));
            shield.position.set(sgn * (L.cradleW * 0.5 + 0.08 * S), 0.02 * S, L.cradleD * 0.5 + 0.04 * S);
            shield.rotation.y = -sgn * 0.28;
            barrelOffset.add(shield);
        }
        shieldGeo.dispose();
    }

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelOffset, [0, 0, 0], {
        role: 'cannon_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Multi-Barrel Grenade Cannon Cluster (2, 3, or 4 barrels)
    const barrelOffsets = barrelCount === 2
        ? [[-0.155 * S, 0], [0.155 * S, 0]]
        : barrelCount === 3
            ? [[0, 0.135 * S], [-0.155 * S, -0.105 * S], [0.155 * S, -0.105 * S]]
            : [[-0.155 * S, 0.135 * S], [0.155 * S, 0.135 * S], [-0.155 * S, -0.135 * S], [0.155 * S, -0.135 * S]];

    const tubeGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.12, 0],
        [L.rBarrel * 1.12, 0.18 * S],
        [L.rBarrel * 0.96, 0.22 * S],
        [L.rBarrel * 0.96, L.barrelLen - 0.16 * S],
        [L.rBarrel * 1.18, L.barrelLen - 0.12 * S],
        [L.rBarrel * 1.24, L.barrelLen - 0.02 * S],
        [L.rBarrel * 0.80, L.barrelLen],
        [0, L.barrelLen - 0.06 * S]
    ], 14);
    tubeGeo.rotateX(Math.PI * 0.5);

    const muzzleBandGeo = makeLatheProfile([
        [L.rBarrel * 1.02, 0], [L.rBarrel * 1.26, 0],
        [L.rBarrel * 1.26, 0.09 * S], [L.rBarrel * 1.02, 0.09 * S]
    ], 14);
    muzzleBandGeo.rotateX(Math.PI * 0.5);

    const borePlugGeo = makeLatheProfile([[0, 0], [L.rBarrel * 0.72, 0], [L.rBarrel * 0.72, 0.04 * S], [0, 0.04 * S]], 12);
    borePlugGeo.rotateX(Math.PI * 0.5);

    const barrelStartZ = 0.34 * S;
    barrelOffsets.forEach(([bx, by], idx) => {
        const tube = markNamedPart(makeMesh(`pod_cannon_barrel_${idx + 1}`, tubeGeo, matBarrel));
        tube.position.set(bx, by, barrelStartZ);
        const band = makeMesh(`pod_muzzle_band_${idx + 1}`, muzzleBandGeo, matBrass);
        band.position.set(bx, by, barrelStartZ + L.barrelLen - 0.14 * S);
        const bore = makeMesh(`pod_muzzle_bore_${idx + 1}`, borePlugGeo, matRubber, false);
        bore.position.set(bx, by, barrelStartZ + L.barrelLen - 0.075 * S);
        recoilPivot.add(tube, band, bore);
    });
    tubeGeo.dispose(); muzzleBandGeo.dispose(); borePlugGeo.dispose();

    const clampW = (barrelCount >= 3 ? 0.58 : 0.56) * S;
    const clampH = (barrelCount >= 3 ? 0.52 : 0.30) * S;
    const barrelClamp = markNamedPart(makeMesh('pod_barrel_clamp', bakeConvexEdgeHighlight(makeRoundedBox(clampW, clampH, 0.14 * S, 0.04 * S, 2, 2.4)), matFrame));
    barrelClamp.position.set(0, 0, barrelStartZ + 0.36 * S);
    recoilPivot.add(barrelClamp);

    const chargeGeo = makeRoundedBox(0.055 * S, 0.045 * S, 0.32 * S, 0.01 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const chargeBar = makeMesh(`pod_charge_bar_${sgn > 0 ? 'l' : 'r'}`, chargeGeo, matGlow, false);
        chargeBar.position.set(sgn * (clampW * 0.48), clampH * 0.34, barrelStartZ + 0.24 * S);
        recoilPivot.add(chargeBar);
    }
    chargeGeo.dispose();

    // --- 4. Sockets & Colliders ---
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelTipZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYaw, [0, L.turretTopY, -0.46 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthBase, plinthStep, pedestal], { name: 'col_pod_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_pod_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}