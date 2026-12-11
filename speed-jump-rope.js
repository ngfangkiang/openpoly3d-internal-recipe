// Asset: speed_jump_rope | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Pro ball-bearing speed jump rope with knurled anodized handles, optional digital counter & tail weights.
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'speed_jump_rope',
    name: 'Pro Speed Jump Rope',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.30,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['fitness_equipment', 'cardio_prop', 'handheld_tool'],
    sceneTags: ['gym', 'fitness', 'jump_rope', 'cardio', 'sport', 'crossfit', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'crimson_carbon',
            options: ['crimson_carbon', 'cobalt_titanium', 'volt_stealth']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasCounterModule: { type: 'boolean', group: 'structure', default: true },
        hasWeightInserts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pro Crimson Speed Rope',
            values: {
                colorway: 'crimson_carbon',
                accentColor: '',
                coilSpread: 1.0,
                hasCounterModule: true,
                hasWeightInserts: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Ultralight Race Rope',
            values: {
                colorway: 'cobalt_titanium',
                accentColor: '',
                coilSpread: 0.85,
                hasCounterModule: false,
                hasWeightInserts: false,
                nightMode: false,
                scale: 0.90
            }
        },
        grand_max: {
            label: 'Heavy Weighted Trainer',
            values: {
                colorway: 'volt_stealth',
                accentColor: '',
                coilSpread: 1.20,
                hasCounterModule: true,
                hasWeightInserts: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night HIIT Backlit Mode',
            values: {
                colorway: 'crimson_carbon',
                accentColor: '#00E5FF',
                coilSpread: 1.05,
                hasCounterModule: true,
                hasWeightInserts: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Weighted Analog Rope',
            values: {
                colorway: 'cobalt_titanium',
                accentColor: '#FF9E2C',
                coilSpread: 1.10,
                hasCounterModule: false,
                hasWeightInserts: true,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'hex_rubber_dumbbell',
        'competition_kettlebell',
        'adjustable_weight_bench',
        'gym_foam_roller'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_carbon', 'cobalt_titanium', 'volt_stealth'], 'crimson_carbon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilSpread = clamp(options.coilSpread, 0.85, 1.20, 1.0);
    const hasCounterModule = options.hasCounterModule !== undefined ? Boolean(options.hasCounterModule) : true;
    const hasWeightInserts = options.hasWeightInserts !== undefined ? Boolean(options.hasWeightInserts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        coilSpread,
        hasCounterModule,
        hasWeightInserts,
        nightMode,
        scale: S
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crimson_carbon: {
            anodized: '#C93B4B',
            grip: '#2A2F38',
            cable: '#E04858',
            steel: '#B8C4D0',
            brass: '#D4A24C',
            strap: '#22262E',
            pod: '#2C323C',
            glow: '#00E5FF'
        },
        cobalt_titanium: {
            anodized: '#2F6FD6',
            grip: '#2B313B',
            cable: '#3E8BFF',
            steel: '#C4CFD9',
            brass: '#D6AC5B',
            strap: '#232832',
            pod: '#2D3440',
            glow: '#FF9E2C'
        },
        volt_stealth: {
            anodized: '#3A414A',
            grip: '#242830',
            cable: '#9BE82C',
            steel: '#B2BEC9',
            brass: '#C99B44',
            strap: '#1E2229',
            pod: '#282D36',
            glow: '#A8FF35'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_carbon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilSpread,
        hasCounterModule,
        hasWeightInserts,
        handleLen: 0.215 * S,
        rHandle: 0.0175 * S,
        rGripOuter: 0.0205 * S,
        rBearing: 0.0155 * S,
        rCable: 0.0052 * S,
        swivelLen: 0.036 * S,
        handleSepX: 0.088 * S,
        handleZ: 0.145 * S,
        handleYaw: 0.24,
        coilRxOuter: 0.225 * coilSpread * S,
        coilRzOuter: 0.165 * coilSpread * S,
        coilRxInner: 0.192 * coilSpread * S,
        coilRzInner: 0.142 * coilSpread * S,
        coilCenterZ: -0.095 * coilSpread * S,
        weightExtLen: 0.038 * S,
        podW: 0.034 * S,
        podH: 0.017 * S,
        podD: 0.056 * S
    });

    const matAnodized = makeMat('mat_rope_anodized', 'primary_surface', {
        color: pal.anodized,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matGrip = makeMat('mat_rope_grip', 'secondary_trim', {
        color: pal.grip,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_rope_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_rope_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCable = makeMat('mat_rope_cable', 'cloth_accent', {
        color: pal.cable,
        roughness: 0.42,
        metalness: 0.06,
        microKind: 'rubber'
    });
    const matStrap = makeMat('mat_rope_strap', 'secondary_trim', {
        color: pal.strap,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matPod = makeMat('mat_rope_pod', 'primary_surface', {
        color: pal.pod,
        roughness: 0.46,
        metalness: 0.06,
        microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_rope_glass', 'glass_clear', {
        color: '#C8ECFF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rope_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_rope_lcd_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0B131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#6C849A';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('PRO-SR1', 26, 48, 170);
        ctx.textAlign = 'right';
        ctx.fillText('142 RPM', w - 26, 48, 170);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 112px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('0428', w * 0.5, 168, w - 48);
        ctx.fillStyle = '#9BB4C9';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('JUMPS', 26, h - 26, 150);
        ctx.textAlign = 'right';
        ctx.fillText('03:15', w - 26, h - 26, 150);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.18,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matStrapBadge = makeCanvasDecal('mat_rope_strap_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.anodized;
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 5;
        ctx.strokeRect(16, 20, w - 32, h - 40);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SR-1 PRO', w * 0.5, h * 0.52, w - 48);
    }, {
        width: 256,
        height: 128,
        transparent: true,
        alphaTest: 0.35,
        roughness: 0.55,
        metalness: 0.08
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_carbon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rope_anodized) matByName.mat_rope_anodized.color.set(p.anodized);
        if (matByName.mat_rope_grip) matByName.mat_rope_grip.color.set(p.grip);
        if (matByName.mat_rope_cable) matByName.mat_rope_cable.color.set(p.cable);
        if (matByName.mat_rope_steel) matByName.mat_rope_steel.color.set(p.steel);
        if (matByName.mat_rope_brass) matByName.mat_rope_brass.color.set(p.brass);
        if (matByName.mat_rope_strap) matByName.mat_rope_strap.color.set(p.strap);
        if (matByName.mat_rope_pod) matByName.mat_rope_pod.color.set(p.pod);
        if (matByName.mat_rope_glow) {
            matByName.mat_rope_glow.color.set(g);
            setDayEmissive(matByName.mat_rope_glow, g, 0.25);
            setNightEmissive(matByName.mat_rope_glow, g, 1.45);
        }
        if (matByName.mat_rope_lcd_decal) {
            setDayEmissive(matByName.mat_rope_lcd_decal, g, 0.22);
            setNightEmissive(matByName.mat_rope_lcd_decal, g, 1.15);
        }
    });

    // Shared watertight lathe geometries for both handles (axis +Y maps to -Z toward swivel)
    const hLen = L.handleLen;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rHandle * 0.96, 0],
        [L.rHandle * 1.06, 0.008 * S],
        [L.rHandle * 1.04, 0.026 * S],
        [L.rHandle * 0.94, 0.036 * S],
        [L.rHandle * 0.90, hLen * 0.78],
        [L.rHandle * 1.04, hLen * 0.85],
        [L.rHandle * 0.96, hLen * 0.94],
        [L.rBearing * 0.92, hLen],
        [0, hLen]
    ], 16);

    const gripGeo = makeLatheProfile([
        [0, 0.034 * S],
        [L.rGripOuter * 0.96, 0.034 * S],
        [L.rGripOuter, 0.044 * S],
        [L.rGripOuter * 1.01, hLen * 0.34],
        [L.rGripOuter * 0.94, hLen * 0.42],
        [L.rGripOuter * 1.02, hLen * 0.56],
        [L.rGripOuter * 0.98, hLen * 0.74],
        [L.rGripOuter * 0.92, hLen * 0.79],
        [0, hLen * 0.79]
    ], 16);

    const collarRearGeo = makeLatheProfile([
        [0, 0.022 * S],
        [L.rGripOuter * 1.03, 0.024 * S],
        [L.rGripOuter * 1.04, 0.035 * S],
        [0, 0.036 * S]
    ], 14);

    const collarFrontGeo = makeLatheProfile([
        [0, hLen * 0.785],
        [L.rGripOuter * 1.02, hLen * 0.790],
        [L.rGripOuter * 1.03, hLen * 0.845],
        [0, hLen * 0.850]
    ], 14);

    const ledRingGeo = makeLatheProfile([
        [0, hLen * 0.915],
        [L.rHandle * 1.03, hLen * 0.918],
        [L.rHandle * 1.03, hLen * 0.948],
        [0, hLen * 0.952]
    ], 14);

    const bearingGeo = makeLatheProfile([
        [0, hLen - 0.004 * S],
        [L.rBearing * 0.98, hLen - 0.004 * S],
        [L.rBearing * 1.02, hLen + 0.008 * S],
        [L.rBearing * 0.82, hLen + 0.018 * S],
        [L.rBearing * 0.58, hLen + 0.024 * S],
        [0, hLen + 0.024 * S]
    ], 14);

    const clampGeo = makeLatheProfile([
        [0, 0],
        [0.0095 * S, 0],
        [0.0102 * S, 0.007 * S],
        [0.0085 * S, 0.018 * S],
        [0, 0.018 * S]
    ], 10);

    const thumbscrewGeo = makeLatheProfile([
        [0, 0],
        [0.0055 * S, 0],
        [0.0055 * S, 0.006 * S],
        [0.0082 * S, 0.008 * S],
        [0.0082 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 10);

    const weightCollarGeo = hasWeightInserts ? makeLatheProfile([
        [0, -L.weightExtLen * 0.74],
        [L.rGripOuter * 0.96, -L.weightExtLen * 0.74],
        [L.rGripOuter * 1.05, -L.weightExtLen * 0.58],
        [L.rGripOuter * 1.05, -0.004 * S],
        [L.rHandle * 0.98, 0.005 * S],
        [0, 0.005 * S]
    ], 14) : null;

    const weightBumperGeo = hasWeightInserts ? makeLatheProfile([
        [0, -L.weightExtLen],
        [L.rHandle * 0.72, -L.weightExtLen],
        [L.rGripOuter * 1.02, -L.weightExtLen * 0.84],
        [L.rGripOuter * 0.98, -L.weightExtLen * 0.70],
        [0, -L.weightExtLen * 0.70]
    ], 14) : null;

    const weightBoltGeo = hasWeightInserts ? makeLatheProfile([
        [0, -L.weightExtLen - 0.004 * S],
        [0.0075 * S, -L.weightExtLen - 0.004 * S],
        [0.0075 * S, -L.weightExtLen + 0.004 * S],
        [0, -L.weightExtLen + 0.004 * S]
    ], 6) : null;

    const swivelAnchors = {};
    const handleCenterY = L.rGripOuter * 1.04;

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hGroup = makeGroup(`handle_${tag}_group`);
        hGroup.position.set(sgn * L.handleSepX, handleCenterY, L.handleZ);
        hGroup.rotation.y = sgn * L.handleYaw;
        animGroup.add(hGroup);

        // Lathe axis container: local +Y maps to local -Z (swivel toward coil)
        const latheHost = makeGroup(`handle_${tag}_axis`);
        latheHost.position.set(0, 0, hLen * 0.46);
        latheHost.rotation.x = -Math.PI * 0.5;
        hGroup.add(latheHost);

        const barrel = markNamedPart(makeMesh(`handle_barrel_${tag}`, barrelGeo, matAnodized));
        const grip = markNamedPart(makeMesh(`handle_grip_${tag}`, gripGeo, matGrip));
        const collarR = makeMesh(`handle_collar_rear_${tag}`, collarRearGeo, matBrass);
        const collarF = makeMesh(`handle_collar_front_${tag}`, collarFrontGeo, matBrass);
        const ledRing = makeMesh(`handle_led_ring_${tag}`, ledRingGeo, matGlow, false);
        const bearing = markNamedPart(makeMesh(`bearing_housing_${tag}`, bearingGeo, matSteel));
        latheHost.add(barrel, grip, collarR, collarF, ledRing, bearing);

        // 90-degree speed-bearing yoke & cable clamp at swivel tip
        const swivelZ = hLen * 0.46 - (hLen + 0.022 * S);
        const yoke = markNamedPart(makeMesh(`swivel_yoke_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.022 * S, 0.004 * S, 2, 2.4)), matSteel));
        yoke.position.set(0, 0, swivelZ - 0.006 * S);

        const pin = makeMesh(`swivel_pin_${tag}`, new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.024 * S, 8), matBrass);
        pin.rotation.z = Math.PI * 0.5;
        pin.position.set(0, 0, swivelZ - 0.010 * S);

        const clampMesh = makeMesh(`cable_clamp_${tag}`, clampGeo, matSteel);
        clampMesh.rotation.x = -Math.PI * 0.5;
        clampMesh.position.set(0, 0, swivelZ - 0.008 * S);

        const screw = makeMesh(`thumbscrew_${tag}`, thumbscrewGeo, matBrass);
        screw.position.set(0, 0.004 * S, swivelZ - 0.017 * S);
        hGroup.add(yoke, pin, clampMesh, screw);

        if (hasWeightInserts && weightCollarGeo && weightBumperGeo && weightBoltGeo) {
            const wCollar = markNamedPart(makeMesh(`weight_collar_${tag}`, weightCollarGeo, matBrass));
            const wBumper = makeMesh(`weight_bumper_${tag}`, weightBumperGeo, matStrap);
            const wBolt = makeMesh(`weight_bolt_${tag}`, weightBoltGeo, matSteel);
            latheHost.add(wCollar, wBumper, wBolt);
        }

        // Digital LCD jump counter pod mounted on the +X (camera-facing) handle
        if (hasCounterModule && sgn > 0) {
            const podY = L.rGripOuter * 0.82 + L.podH * 0.5;
            const podZ = -hLen * 0.24;
            const podBody = markNamedPart(makeMesh('counter_pod_body', bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.005 * S, 2, 2.4)), matPod));
            podBody.position.set(0, podY, podZ);
            hGroup.add(podBody);

            const bezelW = L.podW * 0.84;
            const bezelD = L.podD * 0.62;
            const bezelH = 0.0048 * S;
            const bezel = makeMesh('counter_bezel', makeRecessedPanel(bezelW, bezelH, bezelD, 0.0032 * S, 0.0032 * S, 0.0014 * S, { upAxis: '+y' }), matSteel);
            bezel.position.set(0, podY + L.podH * 0.5 + bezelH * 0.35, podZ - 0.005 * S);
            hGroup.add(bezel);

            const screenPlate = makeMesh('counter_screen_plate', makeRoundedBox(bezelW - 0.006 * S, 0.002 * S, bezelD - 0.006 * S, 0.0008 * S, 1, 2.4), matPod, false);
            screenPlate.position.set(0, podY + L.podH * 0.5 + 0.0012 * S, podZ - 0.005 * S);
            hGroup.add(screenPlate);

            mountSurfaceDecal('counter_lcd_decal', screenPlate, matScreenDecal, [bezelW - 0.008 * S, bezelD - 0.008 * S], {
                face: '+y',
                surfaceOffset: 0.0016 * S,
                strictOffset: true,
                parent: hGroup
            });

            const lens = makeMesh('counter_lens', makeRoundedBox(bezelW - 0.005 * S, 0.0016 * S, bezelD - 0.005 * S, 0.0008 * S, 1, 2.4), matGlass, false);
            lens.position.set(0, podY + L.podH * 0.5 + bezelH * 0.72, podZ - 0.005 * S);
            hGroup.add(lens);

            const btnMode = makeMesh('counter_btn_mode', makeRoundedBox(0.011 * S, 0.004 * S, 0.007 * S, 0.0018 * S, 1, 2.4), matGlow, false);
            btnMode.position.set(-0.007 * S, podY + L.podH * 0.5 + 0.0014 * S, podZ + L.podD * 0.34);
            const btnReset = makeMesh('counter_btn_reset', makeRoundedBox(0.011 * S, 0.004 * S, 0.007 * S, 0.0018 * S, 1, 2.4), matGrip);
            btnReset.position.set(0.007 * S, podY + L.podH * 0.5 + 0.0014 * S, podZ + L.podD * 0.34);
            hGroup.add(btnMode, btnReset);
        }

        // Exact world-space swivel cable exit anchor (embedded 0.008*S inside clamp)
        const zLocalExit = swivelZ - 0.016 * S;
        const yawRad = sgn * L.handleYaw;
        swivelAnchors[tag] = {
            embed: [
                sgn * L.handleSepX + (zLocalExit + 0.008 * S) * Math.sin(yawRad),
                handleCenterY,
                L.handleZ + (zLocalExit + 0.008 * S) * Math.cos(yawRad)
            ],
            exit: [
                sgn * L.handleSepX + (zLocalExit - 0.018 * S) * Math.sin(yawRad),
                handleCenterY * 0.88,
                L.handleZ + (zLocalExit - 0.018 * S) * Math.cos(yawRad)
            ],
            stop: [
                sgn * L.handleSepX + (zLocalExit - 0.016 * S) * Math.sin(yawRad),
                handleCenterY * 0.90,
                L.handleZ + (zLocalExit - 0.016 * S) * Math.cos(yawRad)
            ],
            yawRad
        };

        addSocket(`grip_${tag}`, hGroup, [0, 0, 0], [Math.PI * 0.5, 0, 0], { provides: 'tool' });
    }

    barrelGeo.dispose();
    gripGeo.dispose();
    collarRearGeo.dispose();
    collarFrontGeo.dispose();
    ledRingGeo.dispose();
    bearingGeo.dispose();
    clampGeo.dispose();
    thumbscrewGeo.dispose();
    if (weightCollarGeo) weightCollarGeo.dispose();
    if (weightBumperGeo) weightBumperGeo.dispose();
    if (weightBoltGeo) weightBoltGeo.dispose();

    // Continuous dual-loop coiled speed cable resting cleanly on y = L.rCable
    const yFloor = L.rCable * 1.05;
    const yStack = L.rCable * 3.15;
    const cz = L.coilCenterZ;
    const rx1 = L.coilRxOuter;
    const rz1 = L.coilRzOuter;
    const rx2 = L.coilRxInner;
    const rz2 = L.coilRzInner;

    const cablePts = [
        swivelAnchors.l.embed,
        swivelAnchors.l.exit,
        [rx1 * 0.56, yFloor + 0.006 * S, cz + rz1 * 0.84],
        [rx1 * 0.98, yFloor, cz + rz1 * 0.24],
        [rx1 * 0.94, yFloor, cz - rz1 * 0.52],
        [rx1 * 0.48, yFloor, cz - rz1 * 0.96],
        [0, yFloor, cz - rz1 * 1.02],
        [-rx1 * 0.52, yFloor, cz - rz1 * 0.94],
        [-rx1 * 0.96, yFloor, cz - rz1 * 0.42],
        [-rx1 * 0.96, yFloor, cz + rz1 * 0.34],
        [-rx2 * 0.62, yFloor + 0.002 * S, cz + rz2 * 0.88],
        [0, yStack * 0.86, cz + rz2 * 0.96],
        [rx2 * 0.66, yStack * 0.94, cz + rz2 * 0.72],
        [rx2 * 0.98, yStack * 0.72, cz + rz2 * 0.08],
        [rx2 * 0.90, yStack * 0.84, cz - rz2 * 0.64],
        [rx2 * 0.44, yStack, cz - rz1 * 0.98],
        [0, yStack, cz - rz1 * 1.02],
        [-rx2 * 0.46, yStack, cz - rz1 * 0.96],
        [-rx2 * 0.88, yStack * 0.80, cz - rz2 * 0.54],
        [-rx2 * 0.84, yFloor + 0.008 * S, cz + rz2 * 0.16],
        [-rx2 * 0.54, yFloor + 0.010 * S, cz + rz2 * 0.68],
        swivelAnchors.r.exit,
        swivelAnchors.r.embed
    ];

    const cableMesh = markNamedPart(makeMesh('speed_cable_coil', makeTaperedTube(cablePts, L.rCable, 96, 10), matCable));
    animGroup.add(cableMesh);

    // Anti-abrasion center floor wear-sleeve along the outer-left lower arc + twin anodized crimps
    const sleevePts = [
        [-rx1 * 0.95, yFloor, cz - rz1 * 0.38],
        [-rx1 * 1.01, yFloor, cz - rz1 * 0.04],
        [-rx1 * 0.96, yFloor, cz + rz1 * 0.32]
    ];
    const wearSleeve = markNamedPart(makeMesh('cable_wear_sleeve', makeTaperedTube(sleevePts, L.rCable * 1.52, 20, 10), matStrap));
    animGroup.add(wearSleeve);

    const crimpGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rCable * 1.72, -0.006 * S],
        [L.rCable * 1.72, 0.006 * S],
        [0, 0.006 * S]
    ], 10);
    const crimpA = makeMesh('wear_crimp_a', crimpGeo, matAnodized);
    crimpA.position.set(-rx1 * 0.95, yFloor, cz - rz1 * 0.38);
    crimpA.rotation.x = Math.PI * 0.5;
    const crimpB = makeMesh('wear_crimp_b', crimpGeo, matAnodized);
    crimpB.position.set(-rx1 * 0.96, yFloor, cz + rz1 * 0.32);
    crimpB.rotation.x = Math.PI * 0.5;
    animGroup.add(crimpA, crimpB);
    crimpGeo.dispose();

    // Knurled brass cable-length stopper beads near each swivel clamp
    const stopGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rCable * 1.68, -0.006 * S],
        [L.rCable * 1.78, 0],
        [L.rCable * 1.68, 0.006 * S],
        [0, 0.008 * S]
    ], 10);
    for (const tag of ['l', 'r']) {
        const st = makeMesh(`cable_stop_${tag}`, stopGeo, matBrass);
        st.position.set(swivelAnchors[tag].stop[0], swivelAnchors[tag].stop[1], swivelAnchors[tag].stop[2]);
        st.rotation.set(Math.PI * 0.5, 0, -swivelAnchors[tag].yawRad);
        animGroup.add(st);
    }
    stopGeo.dispose();

    // Rear silicone coil cinch strap, metallic buckle & brand badge at the stacked rear apex
    const strapZ = cz - rz1 * 1.02;
    const strapH = yStack + L.rCable * 2.25;
    const strapW = 0.048 * S;
    const strapD = 0.030 * S;
    const strapBody = markNamedPart(makeMesh('coil_strap_body', bakeConvexEdgeHighlight(makeRoundedBox(strapW, strapH, strapD, 0.006 * S, 2, 2.3)), matStrap));
    strapBody.position.set(0, strapH * 0.5, strapZ);
    animGroup.add(strapBody);

    const bucklePts = [
        [-0.016 * S, -0.012 * S],
        [0.016 * S, -0.012 * S],
        [0.016 * S, 0.012 * S],
        [-0.016 * S, 0.012 * S]
    ];
    const buckleHole = [
        [-0.010 * S, -0.0065 * S],
        [0.010 * S, -0.0065 * S],
        [0.010 * S, 0.0065 * S],
        [-0.010 * S, 0.0065 * S]
    ];
    const buckleFrame = markNamedPart(makeMesh('coil_buckle_frame', makeBeveledExtrude(bucklePts, 0.006 * S, 0.0016 * S, { axis: 'z', holes: [buckleHole] }), matSteel));
    buckleFrame.position.set(0, strapH * 0.56, strapZ - strapD * 0.5 - 0.002 * S);
    animGroup.add(buckleFrame);

    mountSurfaceDecal('coil_strap_badge_decal', strapBody, matStrapBadge, [strapW * 0.78, strapD * 0.72], {
        face: '+y',
        surfaceOffset: 0.0022 * S,
        strictOffset: true,
        parent: animGroup
    });

    addSocket('vfx_trail', animGroup, [0, yStack, strapZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_jump_rope_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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