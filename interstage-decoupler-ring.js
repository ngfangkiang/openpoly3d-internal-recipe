// Asset: interstage_decoupler_ring | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Aerospace Stage Separation Ring

export const meta = {
    id: 'interstage_decoupler_ring',
    name: 'Interstage Decoupler Ring',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.35,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'pipe_ports', 'stage_separation'],
    sceneTags: ['space', 'rocket', 'interstage', 'decoupler', 'aerospace', 'machinery', 'orbital'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'orbital_ceramic',
            options: ['orbital_ceramic', 'launch_hazard', 'deep_titanium']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        clampCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        ringHeight: { type: 'number', group: 'proportion', default: 0.75, min: 0.55, max: 0.95, step: 0.1 },
        hasUmbilicalTower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Ceramic 6-Clamp',
            values: {
                colorway: 'orbital_ceramic',
                accentColor: '',
                clampCount: 6,
                ringHeight: 0.75,
                hasUmbilicalTower: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact 4-Clamp Adapter',
            values: {
                colorway: 'deep_titanium',
                accentColor: '',
                clampCount: 4,
                ringHeight: 0.55,
                hasUmbilicalTower: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy 8-Clamp Booster Ring',
            values: {
                colorway: 'launch_hazard',
                accentColor: '',
                clampCount: 8,
                ringHeight: 0.95,
                hasUmbilicalTower: true,
                nightMode: false,
                scale: 1.18
            }
        },
        night_or_state: {
            label: 'Night Armed Staging Ring',
            values: {
                colorway: 'orbital_ceramic',
                accentColor: '#00E5FF',
                clampCount: 8,
                ringHeight: 0.75,
                hasUmbilicalTower: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Clean Fairing Decoupler',
            values: {
                colorway: 'launch_hazard',
                accentColor: '#FF9E2C',
                clampCount: 6,
                ringHeight: 0.65,
                hasUmbilicalTower: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'orbital_docking_collar',
        'cryo_fuel_manifold',
        'rcs_thruster_pod',
        'launch_umbilical_arm'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_ceramic', 'launch_hazard', 'deep_titanium'], 'orbital_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clampCount = clampInt(options.clampCount, 4, 8, 6);
    const ringHeight = clamp(options.ringHeight, 0.55, 0.95, 0.75);
    const hasUmbilicalTower = options.hasUmbilicalTower !== undefined ? Boolean(options.hasUmbilicalTower) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clampCount, ringHeight, hasUmbilicalTower, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_ceramic: {
            hull: '#E4E9F0',
            frame: '#3A414A',
            gear: '#D4A24C',
            rubber: '#242830',
            stripe: '#FF9E2C',
            glow: '#00E5FF'
        },
        launch_hazard: {
            hull: '#D8DEE6',
            frame: '#2E343D',
            gear: '#E09F3E',
            rubber: '#1F2329',
            stripe: '#C93B4B',
            glow: '#FF9E2C'
        },
        deep_titanium: {
            hull: '#5A6473',
            frame: '#2A3038',
            gear: '#B8C4D0',
            rubber: '#1D2026',
            stripe: '#2F6FD6',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = ringHeight * S;
    const L = strictLayout({
        S,
        clampCount,
        hasUmbilicalTower,
        totalH,
        baseH: 0.11 * S,
        topCollarH: 0.10 * S,
        lockRingY: totalH * 0.52,
        lockBandH: 0.11 * S,
        rBore: 0.58 * S,
        rInnerGearOut: 0.56 * S,
        rInnerGearIn: 0.44 * S,
        rBarrel: 0.84 * S,
        rChannel: 0.77 * S,
        rLockInner: 0.79 * S,
        rLockOuter: 0.90 * S,
        rFlangeBot: 0.99 * S,
        rFlangeTop: 0.94 * S,
        portY: 0.22 * S,
        portX: 0.97 * S,
        umbilicalR: 0.99 * S
    });

    const matHull = makeMat('mat_dec_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.46,
        metalness: 0.14,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_dec_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.38,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matGear = makeMat('mat_dec_gear', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_dec_chrome', 'metal_hardware', {
        color: '#C8D3DF',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_dec_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matStripe = makeMat('mat_dec_stripe', 'cloth_accent', {
        color: pal.stripe,
        roughness: 0.42,
        metalness: 0.10
    });
    const matGlass = makeMat('mat_dec_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.38,
        depthWrite: false
    });
    const matGlow = makeMat('mat_dec_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dec_hull) matByName.mat_dec_hull.color.set(p.hull);
        if (matByName.mat_dec_frame) matByName.mat_dec_frame.color.set(p.frame);
        if (matByName.mat_dec_gear) matByName.mat_dec_gear.color.set(p.gear);
        if (matByName.mat_dec_rubber) matByName.mat_dec_rubber.color.set(p.rubber);
        if (matByName.mat_dec_stripe) matByName.mat_dec_stripe.color.set(p.stripe);
        if (matByName.mat_dec_beacon) {
            matByName.mat_dec_beacon.color.set(g);
            setDayEmissive(matByName.mat_dec_beacon, g, 0.28);
            setNightEmissive(matByName.mat_dec_beacon, g, 1.55);
        }
    });

    // 1. Primary Structural Shell: Lower Elastomer Seal, Lower Docking Flange, Main Barrel, Upper Adapter Collar
    const sealGeo = makeLatheProfile([
        [L.rBore + 0.04 * S, 0],
        [L.rFlangeBot - 0.03 * S, 0],
        [L.rFlangeBot - 0.01 * S, 0.028 * S],
        [L.rBore + 0.04 * S, 0.028 * S],
        [L.rBore + 0.04 * S, 0]
    ], 28);
    animGroup.add(markNamedPart(makeMesh('dec_elastomer_seal', sealGeo, matRubber)));
    sealGeo.dispose();

    const lowerFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBore, 0.024 * S],
        [L.rFlangeBot, 0.024 * S],
        [L.rFlangeBot, L.baseH * 0.78],
        [L.rFlangeBot - 0.04 * S, L.baseH],
        [L.rBarrel + 0.01 * S, L.baseH],
        [L.rBarrel + 0.01 * S, L.baseH + 0.03 * S],
        [L.rBore, L.baseH + 0.03 * S],
        [L.rBore, 0.024 * S]
    ], 28));
    animGroup.add(markNamedPart(makeMesh('dec_lower_flange', lowerFlangeGeo, matFrame)));
    lowerFlangeGeo.dispose();

    const chanBotY = L.lockRingY - L.lockBandH * 0.62;
    const chanTopY = L.lockRingY + L.lockBandH * 0.62;
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBore, L.baseH + 0.02 * S],
        [L.rBarrel, L.baseH + 0.02 * S],
        [L.rBarrel, chanBotY - 0.02 * S],
        [L.rChannel, chanBotY],
        [L.rChannel, chanTopY],
        [L.rBarrel, chanTopY + 0.02 * S],
        [L.rBarrel, L.totalH - L.topCollarH],
        [L.rBore, L.totalH - L.topCollarH],
        [L.rBore, L.baseH + 0.02 * S]
    ], 28));
    animGroup.add(markNamedPart(makeMesh('dec_main_barrel', barrelGeo, matHull)));
    barrelGeo.dispose();

    const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBore - 0.01 * S, L.totalH - L.topCollarH - 0.015 * S],
        [L.rFlangeTop, L.totalH - L.topCollarH - 0.015 * S],
        [L.rFlangeTop, L.totalH - 0.025 * S],
        [L.rFlangeTop - 0.035 * S, L.totalH],
        [L.rBore + 0.02 * S, L.totalH],
        [L.rBore - 0.01 * S, L.totalH - 0.03 * S],
        [L.rBore - 0.01 * S, L.totalH - L.topCollarH - 0.015 * S]
    ], 28));
    animGroup.add(markNamedPart(makeMesh('dec_upper_collar', upperCollarGeo, matFrame)));
    upperCollarGeo.dispose();

    // Accent ceramic thermal stripe around upper barrel
    const stripeGeo = makeLatheProfile([
        [L.rBarrel - 0.005 * S, chanTopY + 0.035 * S],
        [L.rBarrel + 0.010 * S, chanTopY + 0.035 * S],
        [L.rBarrel + 0.010 * S, chanTopY + 0.080 * S],
        [L.rBarrel - 0.005 * S, chanTopY + 0.080 * S],
        [L.rBarrel - 0.005 * S, chanTopY + 0.035 * S]
    ], 28);
    animGroup.add(makeMesh('dec_thermal_stripe', stripeGeo, matStripe));
    stripeGeo.dispose();

    // Internal structural stiffener & bearing shelf for top-down depth
    const innerShelfGeo = makeLatheProfile([
        [L.rInnerGearIn + 0.02 * S, L.baseH + 0.05 * S],
        [L.rBore + 0.015 * S, L.baseH + 0.05 * S],
        [L.rBore + 0.015 * S, L.baseH + 0.11 * S],
        [L.rInnerGearIn + 0.03 * S, L.baseH + 0.11 * S],
        [L.rInnerGearIn + 0.02 * S, L.baseH + 0.05 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('dec_inner_baffle_shelf', innerShelfGeo, matFrame)));
    innerShelfGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const pA = [Math.cos(ang) * (L.rBore + 0.01 * S), L.totalH - L.topCollarH - 0.03 * S, Math.sin(ang) * (L.rBore + 0.01 * S)];
        const pB = [Math.cos(ang) * (L.rInnerGearIn + 0.05 * S), L.baseH + 0.08 * S, Math.sin(ang) * (L.rInnerGearIn + 0.05 * S)];
        makeStrutBetween(`dec_inner_rib_${i + 1}`, pA, pB, 0.022 * S, matFrame, { embed: 0.015 * S, parent: animGroup });
    }

    // 2. Rotary Mechanisms: Outer Marmon Lock Ring + Inner Vernier Indexing Gear
    const makeCircleHole = (radius, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.lockRingY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rLockOuter, L.rLockOuter - 0.055 * S, 0.48),
        L.lockBandH * 0.72,
        0.010 * S,
        { axis: 'y', bevelSegments: 1, holes: [makeCircleHole(L.rLockInner, 24)] }
    ));
    ringOuterPivot.add(markNamedPart(makeMesh('dec_outer_lock_cog', outerCogGeo, matGear)));
    outerCogGeo.dispose();

    const lugGeo = makeRoundedBox(0.055 * S, L.lockBandH * 0.42, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const lug = makeMesh(`dec_lock_lug_${i + 1}`, lugGeo, matChrome);
        lug.position.set(Math.cos(a) * (L.rLockOuter - 0.05 * S), 0, Math.sin(a) * (L.rLockOuter - 0.05 * S));
        lug.rotation.y = -a + Math.PI * 0.5;
        ringOuterPivot.add(lug);
    }
    lugGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.baseH + 0.145 * S, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(18, L.rInnerGearOut, L.rInnerGearOut - 0.045 * S, 0.45),
        0.065 * S,
        0.008 * S,
        { axis: 'y', bevelSegments: 1, holes: [makeCircleHole(L.rInnerGearIn, 20)] }
    ));
    ringInnerPivot.add(markNamedPart(makeMesh('dec_inner_vernier_gear', innerCogGeo, matGear)));
    innerCogGeo.dispose();

    // 3. Radial Pyrotechnic Separation Clamps & Pneumatic Pushers (strictly clear of outer lock sweep)
    const lowerClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.13 * S, 0.016 * S, 2, 2.5));
    const upperLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.10 * S, 0.12 * S, 0.014 * S, 2, 2.5));
    const boltCapGeo = makeLatheProfile([
        [0, 0],
        [0.034 * S, 0],
        [0.034 * S, 0.042 * S],
        [0.022 * S, 0.058 * S],
        [0, 0.058 * S]
    ], 10);

    for (let i = 0; i < L.clampCount; i++) {
        const a = (i / L.clampCount) * Math.PI * 2 + Math.PI / L.clampCount;
        const cosA = Math.cos(a);
        const sinA = Math.sin(a);
        const clampR = L.rBarrel + 0.05 * S;

        const lowClamp = makeMesh(`dec_pyro_clamp_low_${i + 1}`, lowerClampGeo, matFrame);
        lowClamp.position.set(cosA * clampR, L.baseH + 0.065 * S, sinA * clampR);
        lowClamp.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(lowClamp);

        const upLatch = makeMesh(`dec_shear_latch_top_${i + 1}`, upperLatchGeo, matFrame);
        upLatch.position.set(cosA * (L.rBarrel + 0.04 * S), L.totalH - L.topCollarH * 0.65, sinA * (L.rBarrel + 0.04 * S));
        upLatch.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(upLatch);

        const cap = makeMesh(`dec_explosive_bolt_${i + 1}`, boltCapGeo, matChrome);
        cap.position.set(cosA * (L.rBarrel + 0.065 * S), L.totalH - L.topCollarH * 0.15, sinA * (L.rBarrel + 0.065 * S));
        animGroup.add(cap);
    }
    lowerClampGeo.dispose();
    upperLatchGeo.dispose();
    boltCapGeo.dispose();

    // Flange hex bolts around lower & upper docking lips
    const hexBoltGeo = makeRoundedBox(0.042 * S, 0.026 * S, 0.042 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const bBot = makeMesh(`dec_flange_bolt_bot_${i + 1}`, hexBoltGeo, matChrome);
        bBot.position.set(Math.cos(a) * (L.rFlangeBot - 0.06 * S), L.baseH + 0.008 * S, Math.sin(a) * (L.rFlangeBot - 0.06 * S));
        bBot.rotation.y = -a;
        animGroup.add(bBot);

        const bTop = makeMesh(`dec_flange_bolt_top_${i + 1}`, hexBoltGeo, matChrome);
        bTop.position.set(Math.cos(a) * (L.rFlangeTop - 0.055 * S), L.totalH + 0.008 * S, Math.sin(a) * (L.rFlangeTop - 0.055 * S));
        bTop.rotation.y = -a;
        animGroup.add(bTop);
    }
    hexBoltGeo.dispose();

    // 4. Side Cryo-Propellant Pipe Ports (-X and +X, below lock ring sweep)
    const portGeo = makeLatheProfile([
        [0.065 * S, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.038 * S],
        [0.095 * S, 0.038 * S],
        [0.095 * S, 0.16 * S],
        [0.065 * S, 0.16 * S],
        [0.065 * S, 0]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`dec_cryo_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rBarrel - 0.03 * S), L.portY, 0);
        animGroup.add(port);
    }
    portGeo.dispose();

    // 5. Front & Rear Aerospace Stencil Plaques (4-View Detail)
    const matStencil = makeCanvasDecal('mat_dec_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 24, 0);
            ctx2d.lineTo(x, 28);
            ctx2d.lineTo(x - 24, 28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STAGE-II DECOUPLER', w * 0.5, h * 0.56, w - 44);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('PYRO ARM // 420 kN', w * 0.5, h * 0.80, w - 48);
    }, { width: 512, height: 192, roughness: 0.45, metalness: 0.15 });

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.135 * S, 0.045 * S, 0.010 * S, 1, 2.5));
    for (const sgnZ of [1, -1]) {
        const plaque = makeMesh(`dec_stencil_plaque_${sgnZ > 0 ? 'f' : 'b'}`, plaqueGeo, matFrame);
        plaque.position.set(0, L.baseH + 0.105 * S, sgnZ * (L.rBarrel + 0.018 * S));
        animGroup.add(plaque);
        mountSurfaceDecal(`dec_stencil_decal_${sgnZ > 0 ? 'f' : 'b'}`, plaque, matStencil, [0.31 * S, 0.11 * S], {
            face: sgnZ > 0 ? '+z' : '-z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });
    }
    plaqueGeo.dispose();

    // 4 Localized Staging Status LEDs on Upper Collar
    const ledGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const led = makeMesh(`dec_stage_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set(Math.cos(a) * (L.rFlangeTop - 0.01 * S), L.totalH - L.topCollarH * 0.5, Math.sin(a) * (L.rFlangeTop - 0.01 * S));
        animGroup.add(led);
    }
    ledGeo.dispose();

    // 6. Hero Asymmetry: Exterior Telemetry Junction Box, Pressure Dial, Umbilical Conduits & Beacon Mast
    let umbilicalGroup = null;
    if (L.hasUmbilicalTower) {
        umbilicalGroup = makeGroup('dec_umbilical_assembly');
        animGroup.add(umbilicalGroup);

        const uAng = Math.PI * 0.25;
        const uX = Math.cos(uAng) * L.umbilicalR;
        const uZ = Math.sin(uAng) * L.umbilicalR;
        const uBoxY = L.totalH * 0.50;

        // Heavy pedestal strut anchoring box to lower flange (strictly outside rLockOuter sweep)
        makeStrutBetween(
            'dec_umbilical_pedestal',
            [Math.cos(uAng) * (L.rFlangeBot - 0.04 * S), L.baseH * 0.7, Math.sin(uAng) * (L.rFlangeBot - 0.04 * S)],
            [uX, uBoxY - 0.12 * S, uZ],
            0.036 * S,
            matFrame,
            { embed: 0.02 * S, parent: umbilicalGroup }
        );

        const jBox = markNamedPart(makeMesh(
            'dec_telemetry_box',
            bakeConvexEdgeHighlight(makeRecessedPanel(0.24 * S, 0.28 * S, 0.14 * S, 0.024 * S, 0.024 * S, 0.012 * S, { upAxis: '+z' })),
            matFrame
        ));
        jBox.position.set(uX, uBoxY, uZ);
        jBox.rotation.y = Math.PI * 0.25;
        umbilicalGroup.add(jBox);

        // Circular Pressure Gauge Dial mounted on front of Telemetry Box
        const dialHousing = makeMesh('dec_pressure_dial_bezel', makeLatheProfile([
            [0, 0],
            [0.072 * S, 0],
            [0.072 * S, 0.026 * S],
            [0.062 * S, 0.032 * S],
            [0, 0.032 * S]
        ], 16), matChrome);
        dialHousing.rotation.x = Math.PI * 0.5;
        dialHousing.position.set(0, 0.03 * S, 0.060 * S);
        jBox.add(dialHousing);

        const matGauge = makeCanvasDecal('mat_dec_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141921';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = pal.stripe;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.8, Math.PI * 1.9);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.28);
            ctx2d.stroke();
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.74, w * 0.45);
        }, {
            width: 256,
            height: 256,
            clipCircle: true,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.25
        });
        mountSurfaceDecal('dec_pressure_gauge_face', dialHousing, matGauge, [0.11 * S, 0.11 * S], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.004 * S,
            parent: jBox
        });

        const dialGlass = makeMesh('dec_pressure_dial_glass', new THREE.CylinderGeometry(0.060 * S, 0.060 * S, 0.006 * S, 16), matGlass, false);
        dialGlass.rotation.x = Math.PI * 0.5;
        dialGlass.position.set(0, 0.03 * S, 0.095 * S);
        jBox.add(dialGlass);

        // Curved Umbilical Conduits connecting box to upper collar and lower flange
        const upperTubePts = [
            [uX, uBoxY + 0.12 * S, uZ],
            [Math.cos(uAng) * (L.umbilicalR + 0.04 * S), L.totalH - 0.04 * S, Math.sin(uAng) * (L.umbilicalR + 0.04 * S)],
            [Math.cos(uAng) * (L.rFlangeTop - 0.02 * S), L.totalH - L.topCollarH * 0.5, Math.sin(uAng) * (L.rFlangeTop - 0.02 * S)]
        ];
        const lowerTubePts = [
            [uX, uBoxY - 0.12 * S, uZ],
            [Math.cos(uAng) * (L.umbilicalR + 0.03 * S), L.baseH + 0.08 * S, Math.sin(uAng) * (L.umbilicalR + 0.03 * S)],
            [Math.cos(uAng) * (L.rBarrel + 0.01 * S), L.baseH + 0.06 * S, Math.sin(uAng) * (L.rBarrel + 0.01 * S)]
        ];
        umbilicalGroup.add(makeMesh('dec_umbilical_conduit_top', makeTaperedTube(upperTubePts, 0.022 * S, 10, 8), matRubber));
        umbilicalGroup.add(makeMesh('dec_umbilical_conduit_bot', makeTaperedTube(lowerTubePts, 0.022 * S, 10, 8), matRubber));

        // Top Telemetry Status Beacon Dome
        const beaconBase = makeMesh('dec_beacon_base', makeLatheProfile([
            [0, 0],
            [0.056 * S, 0],
            [0.056 * S, 0.032 * S],
            [0.042 * S, 0.052 * S],
            [0, 0.052 * S]
        ], 12), matChrome);
        beaconBase.position.set(0, 0.135 * S, 0);
        jBox.add(beaconBase);

        const beaconDome = markNamedPart(makeMesh('dec_status_beacon', new THREE.SphereGeometry(0.044 * S, 12, 10), matGlow, false));
        beaconDome.position.set(0, 0.205 * S, 0);
        jBox.add(beaconDome);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_decoupler_ring', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (umbilicalGroup) {
        addAutoCollider(umbilicalGroup, { name: 'col_umbilical_tower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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