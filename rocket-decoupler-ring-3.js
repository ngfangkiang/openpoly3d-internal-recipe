// Asset: rocket_decoupler_ring | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Hollow aerospace stage-separation ring with rotary lock collar, pyro clamp pods, and cryogenic umbilical bus.

export const meta = {
    id: 'rocket_decoupler_ring',
    name: 'Rocket Decoupler Ring',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'stage_separation'],
    sceneTags: ['rocket', 'decoupler', 'ring', 'space', 'aerospace', 'stage_separator', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_dark', 'lunar_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clampCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasUmbilicalBus: { type: 'boolean', group: 'structure', default: true },
        hasInnerBaffle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Standard',
            values: { colorway: 'orbital_white', accentColor: '', clampCount: 6, hasUmbilicalBus: true, hasInnerBaffle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Clamp Ring',
            values: { colorway: 'titanium_dark', accentColor: '', clampCount: 4, hasUmbilicalBus: false, hasInnerBaffle: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Clamp Lunar',
            values: { colorway: 'lunar_gold', accentColor: '', clampCount: 8, hasUmbilicalBus: true, hasInnerBaffle: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Armed Stage',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', clampCount: 6, hasUmbilicalBus: true, hasInnerBaffle: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean 8-Clamp Interstage',
            values: { colorway: 'titanium_dark', accentColor: '#FF9E2C', clampCount: 8, hasUmbilicalBus: false, hasInnerBaffle: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['rocket_booster_nozzle', 'orbital_docking_collar', 'cryo_fuel_tank_stage', 'launch_umbilical_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_dark', 'lunar_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clampCount = clampInt(options.clampCount, 4, 8, 6);
    const hasUmbilicalBus = options.hasUmbilicalBus !== undefined ? Boolean(options.hasUmbilicalBus) : true;
    const hasInnerBaffle = options.hasInnerBaffle !== undefined ? Boolean(options.hasInnerBaffle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clampCount, hasUmbilicalBus, hasInnerBaffle, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EC', frame: '#3A414A', rotor: '#D4A24C', rubber: '#252932', glow: '#FF9E2C' },
        titanium_dark: { hull: '#4A5260', frame: '#2E333B', rotor: '#B8C4D0', rubber: '#1D2128', glow: '#00E5FF' },
        lunar_gold: { hull: '#C99B3B', frame: '#363C46', rotor: '#EEF5FB', rubber: '#23272F', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        clampCount,
        hasUmbilicalBus,
        hasInnerBaffle,
        rOuter: 0.92 * S,
        rChannel: 0.80 * S,
        rInner: 0.64 * S,
        rRotorIn: 0.815 * S,
        rRotorOut: 0.885 * S,
        rBaffleOut: 0.635 * S,
        rBaffleIn: 0.36 * S,
        ringH: 0.56 * S,
        lowerH: 0.21 * S,
        upperBotY: 0.36 * S,
        seamY: 0.285 * S,
        portY: 0.115 * S,
        portX: 1.08 * S,
        rGauge: 0.082 * S
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const ringSeg = lodSeg(32, 20);
    const smallSeg = lodSeg(14, 10);

    const matHull = makeMat('mat_dec_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_dec_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matRotor = makeMat('mat_dec_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBaffle = makeMat('mat_dec_baffle', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_dec_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_dec_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_dec_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        const stripeW = 28;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + stripeW, 0);
            ctx2d.lineTo(x + stripeW - 32, 34);
            ctx2d.lineTo(x - 32, 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('STAGE SEP // MK-IV', w * 0.5, h * 0.52, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('PYRO LOCK ARMED', w * 0.5, h * 0.78, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.36, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_dec_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14181F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#FF3B6B' : '#DCE4EC';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dec_hull) matByName.mat_dec_hull.color.set(p.hull);
        if (matByName.mat_dec_frame) matByName.mat_dec_frame.color.set(p.frame);
        if (matByName.mat_dec_rotor) matByName.mat_dec_rotor.color.set(p.rotor);
        if (matByName.mat_dec_baffle) matByName.mat_dec_baffle.color.set(p.frame);
        if (matByName.mat_dec_rubber) matByName.mat_dec_rubber.color.set(p.rubber);
        if (matByName.mat_dec_beacon) {
            matByName.mat_dec_beacon.color.set(g);
            setDayEmissive(matByName.mat_dec_beacon, g, 0.32);
            setNightEmissive(matByName.mat_dec_beacon, g, 1.55);
        }
        if (matByName.mat_dec_stencil) {
            setDayEmissive(matByName.mat_dec_stencil, g, 0.22);
            setNightEmissive(matByName.mat_dec_stencil, g, 1.15);
        }
        if (matByName.mat_dec_gauge) {
            setDayEmissive(matByName.mat_dec_gauge, g, 0.25);
            setNightEmissive(matByName.mat_dec_gauge, g, 1.25);
        }
    });

    // Primary structural hollow ring body (lower flange + recessed mid-channel + continuous inner structural bore)
    const hullProfile = [
        [L.rInner, 0.014 * S],
        [L.rOuter + 0.03 * S, 0.014 * S],
        [L.rOuter + 0.03 * S, 0.065 * S],
        [L.rOuter, 0.085 * S],
        [L.rOuter, L.lowerH],
        [L.rChannel, L.lowerH + 0.015 * S],
        [L.rChannel, L.upperBotY - 0.015 * S],
        [L.rOuter, L.upperBotY],
        [L.rOuter, L.ringH - 0.085 * S],
        [L.rOuter + 0.025 * S, L.ringH - 0.065 * S],
        [L.rOuter + 0.025 * S, L.ringH - 0.014 * S],
        [L.rInner, L.ringH - 0.014 * S],
        [L.rInner, L.ringH - 0.08 * S],
        [L.rInner + 0.035 * S, L.ringH - 0.11 * S],
        [L.rInner + 0.035 * S, 0.11 * S],
        [L.rInner, 0.08 * S],
        [L.rInner, 0.014 * S]
    ];
    const mainRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(hullProfile, ringSeg, null, 32));
    const mainRing = markNamedPart(makeMesh('decoupler_main_ring', mainRingGeo, matHull));
    animGroup.add(mainRing);

    // Bottom & top elastomer thermal gaskets (matte rubber contrast, seated flush at y=0 and y=ringH)
    const gasketBotProfile = [
        [L.rInner + 0.02 * S, 0],
        [L.rOuter + 0.012 * S, 0],
        [L.rOuter + 0.012 * S, 0.022 * S],
        [L.rInner + 0.02 * S, 0.022 * S],
        [L.rInner + 0.02 * S, 0]
    ];
    const gasketBot = markNamedPart(makeMesh('decoupler_thermal_gasket_bot', makeLatheProfile(gasketBotProfile, ringSeg), matRubber));
    animGroup.add(gasketBot);

    const gasketTopProfile = [
        [L.rInner + 0.02 * S, L.ringH - 0.022 * S],
        [L.rOuter + 0.010 * S, L.ringH - 0.022 * S],
        [L.rOuter + 0.010 * S, L.ringH],
        [L.rInner + 0.02 * S, L.ringH],
        [L.rInner + 0.02 * S, L.ringH - 0.022 * S]
    ];
    const gasketTop = markNamedPart(makeMesh('decoupler_thermal_gasket_top', makeLatheProfile(gasketTopProfile, ringSeg), matRubber));
    animGroup.add(gasketTop);

    // Rotary locking cam ring inside recessed waist channel (strictly centered at [0, L.seamY, 0], radial_y AO)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.seamY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorH = 0.115 * S;
    const rotorProfile = [
        [L.rRotorIn, -rotorH * 0.5],
        [L.rRotorOut, -rotorH * 0.5],
        [L.rRotorOut + 0.016 * S, -rotorH * 0.28],
        [L.rRotorOut + 0.016 * S, rotorH * 0.28],
        [L.rRotorOut, rotorH * 0.5],
        [L.rRotorIn, rotorH * 0.5],
        [L.rRotorIn, -rotorH * 0.5]
    ];
    const rotorRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(rotorProfile, ringSeg, null, 30));
    ringOuterPivot.add(markNamedPart(makeMesh('decoupler_rotary_lock_ring', rotorRingGeo, matRotor)));

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.068 * S, 0.048 * S, 0.010 * S, 2, smoothVal));
    const pipGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < L.clampCount; i++) {
        const ang = (i / L.clampCount) * Math.PI * 2;
        const rLug = L.rRotorOut + 0.008 * S;
        const lug = makeMesh(`decoupler_rotary_lug_${i + 1}`, lugGeo, matRotor);
        lug.position.set(Math.sin(ang) * rLug, 0, Math.cos(ang) * rLug);
        lug.rotation.y = ang;
        ringOuterPivot.add(lug);

        const pip = makeMesh(`decoupler_rotary_pip_${i + 1}`, pipGeo, matGlow, false);
        pip.position.set(Math.sin(ang) * (rLug + 0.022 * S), 0, Math.cos(ang) * (rLug + 0.022 * S));
        pip.rotation.y = ang;
        ringOuterPivot.add(pip);
    }
    lugGeo.dispose();
    pipGeo.dispose();

    // Optional counter-rotating inner acoustic / blast-deflector baffle ring
    if (L.hasInnerBaffle) {
        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.seamY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const baffleH = 0.095 * S;
        const hubProfile = [
            [L.rBaffleIn, -baffleH * 0.5],
            [L.rBaffleIn + 0.065 * S, -baffleH * 0.5],
            [L.rBaffleIn + 0.075 * S, 0],
            [L.rBaffleIn + 0.065 * S, baffleH * 0.5],
            [L.rBaffleIn, baffleH * 0.5],
            [L.rBaffleIn, -baffleH * 0.5]
        ];
        ringInnerPivot.add(markNamedPart(makeMesh('decoupler_baffle_inner_hub', makeLatheProfile(hubProfile, lodSeg(24, 16)), matBaffle)));

        const collarProfile = [
            [L.rBaffleOut - 0.055 * S, -baffleH * 0.42],
            [L.rBaffleOut, -baffleH * 0.42],
            [L.rBaffleOut, baffleH * 0.42],
            [L.rBaffleOut - 0.055 * S, baffleH * 0.42],
            [L.rBaffleOut - 0.055 * S, -baffleH * 0.42]
        ];
        ringInnerPivot.add(makeMesh('decoupler_baffle_outer_collar', makeLatheProfile(collarProfile, lodSeg(24, 16)), matBaffle));

        const vaneLen = (L.rBaffleOut - L.rBaffleIn) - 0.04 * S;
        const rVaneMid = (L.rBaffleOut + L.rBaffleIn + 0.04 * S) * 0.5;
        const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, vaneLen, 0.008 * S, 1, 2.5));
        for (let v = 0; v < 6; v++) {
            const ang = (v / 6) * Math.PI * 2;
            const vane = makeMesh(`decoupler_baffle_vane_${v + 1}`, vaneGeo, matRotor);
            vane.position.set(Math.sin(ang) * rVaneMid, 0, Math.cos(ang) * rVaneMid);
            vane.rotation.y = ang;
            vane.rotation.z = 0.28;
            ringInnerPivot.add(vane);
        }
        vaneGeo.dispose();
    }

    // Explosive separation clamp pods (mounted outside rotary sweep radius with clean clearance)
    const clampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.15 * S, 0.11 * S, 0.016 * S, 2, smoothVal));
    const clampCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.14 * S, 0.105 * S, 0.015 * S, 2, smoothVal));
    const clampBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.36 * S, 0.052 * S, 0.010 * S, 2, smoothVal));
    const pyroBoltGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.032 * S], [0.022 * S, 0.048 * S], [0, 0.048 * S]
    ], smallSeg);
    pyroBoltGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < L.clampCount; i++) {
        // Offset by half-step so +Z front plate and ±X pipe ports stay unobstructed
        const ang = ((i + 0.5) / L.clampCount) * Math.PI * 2;
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);

        const rBase = L.rOuter + 0.025 * S;
        const cBase = makeMesh(`decoupler_clamp_base_${i + 1}`, clampBaseGeo, matFrame);
        cBase.position.set(sx * rBase, 0.125 * S, cz * rBase);
        cBase.rotation.y = ang;
        animGroup.add(cBase);

        const cCatch = makeMesh(`decoupler_clamp_catch_${i + 1}`, clampCatchGeo, matFrame);
        cCatch.position.set(sx * rBase, L.ringH - 0.12 * S, cz * rBase);
        cCatch.rotation.y = ang;
        animGroup.add(cCatch);

        const rBridge = L.rOuter + 0.068 * S;
        const cBridge = makeMesh(`decoupler_clamp_bridge_${i + 1}`, clampBridgeGeo, matHull);
        cBridge.position.set(sx * rBridge, L.seamY, cz * rBridge);
        cBridge.rotation.y = ang;
        animGroup.add(cBridge);

        const rBolt = rBridge + 0.018 * S;
        const pBolt = makeMesh(`decoupler_clamp_bolt_${i + 1}`, pyroBoltGeo, matRotor);
        pBolt.position.set(sx * rBolt, L.seamY, cz * rBolt);
        pBolt.rotation.y = ang;
        animGroup.add(pBolt);
    }
    clampBaseGeo.dispose();
    clampCatchGeo.dispose();
    clampBridgeGeo.dispose();
    pyroBoltGeo.dispose();

    // Standard ±X cryogenic pipe port flanges (aligned with port_a / port_b sockets)
    const portFlangeGeo = makeLatheProfile([
        [0.072 * S, 0], [0.118 * S, 0], [0.118 * S, 0.036 * S],
        [0.092 * S, 0.036 * S], [0.092 * S, 0.175 * S], [0.128 * S, 0.175 * S],
        [0.128 * S, 0.21 * S], [0.072 * S, 0.21 * S], [0.072 * S, 0]
    ], smallSeg);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`decoupler_pipe_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rOuter - 0.03 * S), L.portY, 0);
        animGroup.add(portMesh);
    }
    portFlangeGeo.dispose();

    // Front (+Z) telemetry stencil boss & circular pressure gauge bezel
    const frontBoss = markNamedPart(makeMesh(
        'decoupler_front_boss',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.165 * S, 0.09 * S, 0.014 * S, 2, smoothVal)),
        matFrame
    ));
    frontBoss.position.set(0, 0.125 * S, L.rOuter + 0.022 * S);
    animGroup.add(frontBoss);

    mountSurfaceDecal('decoupler_front_stencil', frontBoss, matStencil, [0.31 * S, 0.135 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.18, 0], [L.rGauge * 1.18, 0.048 * S],
        [L.rGauge * 1.02, 0.062 * S], [0, 0.062 * S]
    ], smallSeg);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = markNamedPart(makeMesh('decoupler_gauge_bezel', gaugeBezelGeo, matRotor));
    gaugeBezel.position.set(0, L.ringH - 0.105 * S, L.rOuter + 0.008 * S);
    animGroup.add(gaugeBezel);

    mountSurfaceDecal('decoupler_pressure_gauge', gaugeBezel, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Twin status arming beacons on top docking collar (+Z front & -Z rear)
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.032 * S], [0.042 * S, 0.048 * S], [0, 0.048 * S]
    ], smallSeg);
    const beaconBulbGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const bBase = makeMesh(`decoupler_beacon_base_${tag}`, beaconBaseGeo, matFrame);
        bBase.position.set(0, L.ringH - 0.012 * S, sz * (L.rOuter - 0.12 * S));
        const bBulb = makeMesh(`decoupler_status_beacon_${tag}`, beaconBulbGeo, matGlow, false);
        bBulb.position.set(0, L.ringH + 0.046 * S, sz * (L.rOuter - 0.12 * S));
        animGroup.add(bBase, bBulb);
    }
    beaconBaseGeo.dispose();
    beaconBulbGeo.dispose();

    // Top docking collar mounting bolts (8 chunky aerospace bolts for crisp top-down detail)
    const topBoltGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.024 * S, 0.030 * S], [0, 0.030 * S]
    ], 8);
    const rBoltRing = (L.rOuter + L.rInner) * 0.5;
    for (let b = 0; b < 8; b++) {
        const ang = ((b + 0.5) / 8) * Math.PI * 2;
        const bolt = makeMesh(`decoupler_top_bolt_${b + 1}`, topBoltGeo, matRotor);
        bolt.position.set(Math.sin(ang) * rBoltRing, L.ringH - 0.008 * S, Math.cos(ang) * rBoltRing);
        animGroup.add(bolt);
    }
    topBoltGeo.dispose();

    // Asymmetric rear (-Z) cryogenic umbilical junction bus, braided conduits & telemetry whip antenna
    if (L.hasUmbilicalBus) {
        const busZ = -(L.rOuter + 0.145 * S);
        const busBox = markNamedPart(makeMesh(
            'decoupler_umbilical_bus',
            bakeConvexEdgeHighlight(makeRecessedPanel(0.38 * S, 0.34 * S, 0.15 * S, 0.032 * S, 0.035 * S, 0.012 * S, { upAxis: '-z' })),
            matFrame
        ));
        busBox.position.set(0.08 * S, L.seamY, busZ);
        animGroup.add(busBox);

        // Twin structural mounting brackets bridging bus box solidly into lower & upper static rings
        makeStrutBetween('decoupler_bus_strut_bot', [0.08 * S, 0.12 * S, -(L.rOuter - 0.02 * S)], [0.08 * S, 0.17 * S, busZ + 0.04 * S], 0.028 * S, matFrame, { embed: 0.022 * S, parent: animGroup });
        makeStrutBetween('decoupler_bus_strut_top', [0.08 * S, L.ringH - 0.11 * S, -(L.rOuter - 0.02 * S)], [0.08 * S, L.seamY + 0.11 * S, busZ + 0.04 * S], 0.028 * S, matFrame, { embed: 0.022 * S, parent: animGroup });

        // Curved braided cryogenic feed conduits into left/right of rear hull
        for (const sx of [-1, 1]) {
            const conduitPts = [
                [0.08 * S + sx * 0.16 * S, L.seamY - 0.06 * S, busZ + 0.01 * S],
                [0.08 * S + sx * 0.28 * S, L.seamY - 0.12 * S, busZ + 0.08 * S],
                [0.08 * S + sx * 0.34 * S, 0.11 * S, -(L.rOuter - 0.06 * S)]
            ];
            const conduit = makeMesh(
                `decoupler_cryo_conduit_${sx > 0 ? 'l' : 'r'}`,
                makeTaperedTube(conduitPts, 0.024 * S, 12, 8),
                matRubber
            );
            animGroup.add(conduit);
        }

        // Rear-left telemetry mast + whip antenna (strictly outside rotary sweep cylinder)
        const antBase = makeMesh('decoupler_antenna_base', makeRoundedBox(0.075 * S, 0.08 * S, 0.075 * S, 0.012 * S, 1, 2.5), matRotor);
        antBase.position.set(0.24 * S, L.seamY + 0.19 * S, busZ);
        animGroup.add(antBase);

        const antMast = makeMesh(
            'decoupler_telemetry_mast',
            makeLatheProfile([[0, 0], [0.016 * S, 0], [0.011 * S, 0.30 * S], [0.020 * S, 0.32 * S], [0, 0.34 * S]], 8),
            matHull
        );
        antMast.position.set(0.24 * S, L.seamY + 0.22 * S, busZ);
        animGroup.add(antMast);
    }

    // Standard hardware sockets & analytical collider
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.ringH, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_decoupler_ring', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}