// Asset: floor_mounted_turret | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (turret_yaw -> barrel_pitch -> recoil_slide)
// Features: Anchored 4-foot floor plinth, 360° slew gear, coupled elevation piston, single/twin/quad recoil barrels & optional blast shield.

export const meta = {
    id: 'floor_mounted_turret',
    name: 'Floor-Mounted Sentry Turret',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.95,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_turret', 'recoil_barrel', 'vfx_muzzle', 'floor_anchored'],
    sceneTags: ['turret', 'sentry', 'floor_mounted', 'defense', 'scifi', 'machinery', 'rotary', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'tactical_slate',
            options: ['tactical_slate', 'hazard_amber', 'orbital_white']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        barrelConfig: {
            type: 'select',
            group: 'structure',
            default: 'twin',
            options: ['single', 'twin', 'quad']
        },
        hasBlastShield: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        barrelLength: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.75,
            max: 1.35,
            step: 0.05
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Twin Tactical Sentry',
            values: {
                colorway: 'tactical_slate',
                accentColor: '',
                barrelConfig: 'twin',
                hasBlastShield: true,
                barrelLength: 1.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Light Autocannon',
            values: {
                colorway: 'orbital_white',
                accentColor: '',
                barrelConfig: 'single',
                hasBlastShield: false,
                barrelLength: 0.8,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy Quad Siege Turret',
            values: {
                colorway: 'hazard_amber',
                accentColor: '',
                barrelConfig: 'quad',
                hasBlastShield: true,
                barrelLength: 1.3,
                nightMode: false,
                scale: 1.18
            }
        },
        night_or_state: {
            label: 'Night Active Perimeter',
            values: {
                colorway: 'tactical_slate',
                accentColor: '#00E5FF',
                barrelConfig: 'twin',
                hasBlastShield: true,
                barrelLength: 1.05,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Stripped Quad Flak',
            values: {
                colorway: 'hazard_amber',
                accentColor: '#FF3B6B',
                barrelConfig: 'quad',
                hasBlastShield: false,
                barrelLength: 0.9,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'wall_mounted_sentry_turret',
        'ammo_supply_crate',
        'tactical_sensor_beacon',
        'armored_blast_door'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'hazard_amber', 'orbital_white'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelConfig = pick(options.barrelConfig, ['single', 'twin', 'quad'], 'twin');
    const hasBlastShield = options.hasBlastShield !== undefined ? Boolean(options.hasBlastShield) : true;
    const barrelLength = clamp(options.barrelLength, 0.75, 1.35, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        barrelConfig,
        hasBlastShield,
        barrelLength,
        nightMode,
        scale: S
    });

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
        tactical_slate: {
            armor: '#4A5564',
            frame: '#2D343E',
            steel: '#B8C4D0',
            brass: '#D4A24C',
            base: '#232830',
            glow: '#00E5FF',
            stencil: '#E6EDF5'
        },
        hazard_amber: {
            armor: '#D98E2B',
            frame: '#323842',
            steel: '#B4C0CC',
            brass: '#C8943E',
            base: '#242930',
            glow: '#FF9E2C',
            stencil: '#1B1F26'
        },
        orbital_white: {
            armor: '#D8E0E8',
            frame: '#3B4452',
            steel: '#C2CDD8',
            brass: '#D4A24C',
            base: '#2A303A',
            glow: '#38BDF8',
            stencil: '#222A35'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bLen = 0.72 * S * barrelLength;
    const L = strictLayout({
        S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45),
        plinthH: 0.11 * S,
        rPlinth: 0.56 * S,
        pedBotY: 0.09 * S,
        pedTopY: 0.58 * S,
        rPedBot: 0.36 * S,
        rPedTop: 0.25 * S,
        slewY: 0.62 * S,
        rSlew: 0.31 * S,
        trunnionLocalY: 0.36 * S,
        trunnionHalfW: 0.275 * S,
        recW: 0.40 * S,
        recH: 0.24 * S,
        recD: 0.50 * S,
        recoilStartZ: 0.23 * S,
        recoilStroke: 0.10 * S,
        barrelLen: bLen,
        muzzleLen: 0.14 * S,
        barrelTotalLen: bLen + 0.14 * S,
        rBarrel: (barrelConfig === 'single' ? 0.056 : barrelConfig === 'twin' ? 0.042 : 0.032) * S,
        rDrum: 0.135 * S,
        rLens: 0.052 * S
    });

    const matBase = makeMat('mat_turret_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.20,
        hdrMetalness: 0.42,
        microKind: 'panel_lines',
        aoAxis: 'radial_y'
    });
    const matFrame = makeMat('mat_turret_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.48,
        metalness: 0.44,
        hdrMetalness: 0.74,
        microKind: 'metal',
        aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_turret_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.34,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_frame) matByName.mat_turret_frame.color.set(p.frame);
        if (matByName.mat_turret_steel) matByName.mat_turret_steel.color.set(p.steel);
        if (matByName.mat_turret_base) matByName.mat_turret_base.color.set(p.base);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.34);
            setNightEmissive(matByName.mat_turret_glow, g, 1.65);
        }
    });

    // ---- 1. Static Floor Anchor Plinth, Outrigger Feet & Pedestal ----
    const segLathe = lodSeg(20, 12);
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, 0.055 * S],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('turret_floor_plinth', plinthGeo, matBase));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.075 * S, 0.34 * S, 0.018 * S, 2, L.smooth));
    const boltGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.036 * S, 0.034 * S],
        [0.028 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 6);
    const gussetGeo = makeRoundedBox(0.08 * S, 0.22 * S, 0.22 * S, 0.014 * S, 1, L.smooth);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const cx = Math.sin(ang);
        const cz = Math.cos(ang);
        const foot = makeMesh(`turret_outrigger_foot_${i + 1}`, footPadGeo, matFrame);
        foot.position.set(cx * 0.54 * S, 0.0375 * S, cz * 0.54 * S);
        foot.rotation.y = ang;
        animGroup.add(foot);

        const bolt = makeMesh(`turret_anchor_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(cx * 0.64 * S, 0.068 * S, cz * 0.64 * S);
        animGroup.add(bolt);

        const rib = makeMesh(`turret_pedestal_rib_${i + 1}`, gussetGeo, matFrame);
        rib.position.set(cx * 0.34 * S, 0.20 * S, cz * 0.34 * S);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    footPadGeo.dispose();
    boltGeo.dispose();
    gussetGeo.dispose();

    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.pedBotY],
        [L.rPedBot, L.pedBotY],
        [L.rPedBot * 0.96, L.pedBotY + 0.10 * S],
        [L.rPedTop * 1.12, L.pedTopY - 0.14 * S],
        [L.rPedTop, L.pedTopY - 0.04 * S],
        [L.rSlew * 0.96, L.pedTopY],
        [0, L.pedTopY]
    ], segLathe));
    const pedMesh = markNamedPart(makeMesh('turret_pedestal_column', pedGeo, matArmor));
    animGroup.add(pedMesh);

    const slewBaseGeo = makeLatheProfile([
        [0, L.pedTopY - 0.01 * S],
        [L.rSlew, L.pedTopY - 0.01 * S],
        [L.rSlew, L.slewY],
        [L.rSlew * 0.88, L.slewY + 0.015 * S],
        [0, L.slewY + 0.015 * S]
    ], segLathe);
    const slewBaseMesh = markNamedPart(makeMesh('turret_slew_collar', slewBaseGeo, matFrame));
    animGroup.add(slewBaseMesh);

    // Static floor power junction box & conduit port (strictly below slew sweep height)
    const juncBox = markNamedPart(makeMesh(
        'turret_power_junction',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.22 * S, 0.02 * S, 2, L.smooth)),
        matFrame
    ));
    juncBox.position.set(-0.32 * S, 0.19 * S, -0.30 * S);
    animGroup.add(juncBox);

    const portFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.075 * S, 0],
        [0.075 * S, 0.03 * S],
        [0.055 * S, 0.03 * S],
        [0.055 * S, 0.09 * S],
        [0, 0.09 * S]
    ], 12);
    const portFlange = makeMesh('turret_conduit_flange', portFlangeGeo, matBrass);
    portFlange.rotation.z = Math.PI * 0.5;
    portFlange.position.set(-0.42 * S, 0.20 * S, -0.30 * S);
    animGroup.add(portFlange);
    portFlangeGeo.dispose();

    // Front pedestal circular pressure/status dial
    const dialBezelGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.045 * S],
        [0.084 * S, 0.055 * S],
        [0, 0.055 * S]
    ], 16);
    const dialBezel = makeMesh('turret_diag_bezel', dialBezelGeo, matFrame);
    dialBezel.rotation.x = Math.PI * 0.5;
    dialBezel.position.set(0, 0.35 * S, 0.27 * S);
    animGroup.add(dialBezel);
    dialBezelGeo.dispose();

    const matDial = makeCanvasDecal('mat_turret_diag_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.75, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6EDF5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PWR 98%', w * 0.5, h * 0.78, w * 0.62);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('turret_diag_gauge', dialBezel, matDial, [0.15 * S, 0.15 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // ---- 2. Rotary Turret Head (turret_yaw_pivot: 360° Y-Axis) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(22, L.rSlew * 0.96, L.rSlew * 0.85, 0.46),
        0.055 * S,
        0.008 * S,
        { axis: 'y', bevelSegments: 1 }
    ));
    const slewGearMesh = markNamedPart(makeMesh('turret_slew_gear', slewGearGeo, matSteel));
    slewGearMesh.position.set(0, 0.025 * S, 0);
    turretYawPivot.add(slewGearMesh);
    slewGearGeo.dispose();

    const deckMesh = markNamedPart(makeMesh(
        'turret_cradle_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.14 * S, 0.58 * S, 0.032 * S, 2, L.smooth)),
        matArmor
    ));
    deckMesh.position.set(0, 0.115 * S, -0.02 * S);
    turretYawPivot.add(deckMesh);

    // Twin sculpted trunnion cheeks supporting barrel_pitch_pivot
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.22 * S, 0],
        [0.20 * S, 0],
        [0.14 * S, 0.34 * S],
        [-0.12 * S, 0.34 * S]
    ], 0.085 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 2 }));
    const capGeo = makeLatheProfile([
        [0, 0],
        [0.085 * S, 0],
        [0.085 * S, 0.028 * S],
        [0.062 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${tag}`, cheekGeo, matFrame));
        cheek.position.set(sgn * L.trunnionHalfW, 0.12 * S, 0.01 * S);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`turret_trunnion_cap_${tag}`, capGeo, matSteel);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.trunnionHalfW + 0.036 * S), L.trunnionLocalY, 0.02 * S);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // Rear counterweight / reactor battery block (back-3/4 & top-down focal detail)
    const counterBlock = markNamedPart(makeMesh(
        'turret_counterweight_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.28 * S, 0.28 * S, 0.032 * S, 2, L.smooth)),
        matArmor
    ));
    counterBlock.position.set(0, 0.25 * S, -0.28 * S);
    turretYawPivot.add(counterBlock);

    const topHatch = makeMesh(
        'turret_top_service_hatch',
        makeRecessedPanel(0.30 * S, 0.04 * S, 0.18 * S, 0.032 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' }),
        matFrame
    );
    topHatch.position.set(0, 0.398 * S, -0.28 * S);
    turretYawPivot.add(topHatch);

    const finGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, L.smooth);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`turret_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, 0.18 * S + f * 0.068 * S, -0.43 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    const matRearStencil = makeCanvasDecal('mat_turret_rear_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#D98E2B';
        ctx2d.fillRect(16, 16, w - 32, 36);
        ctx2d.fillStyle = '#181C24';
        for (let x = 24; x < w - 32; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 16);
            ctx2d.lineTo(x + 22, 16);
            ctx2d.lineTo(x + 4, 52);
            ctx2d.lineTo(x - 18, 52);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.stencil;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV SENTRY', w * 0.5, 132, w - 48);
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('AUTO-TRACK 360', w * 0.5, 186, w - 48);
    }, { width: 512, height: 256 });
    mountSurfaceDecal('turret_rear_decal', counterBlock, matRearStencil, [0.34 * S, 0.17 * S], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        parent: turretYawPivot
    });

    // Status beacon on top-rear-right of counterweight
    const beaconBase = makeMesh('turret_beacon_base', makeLatheProfile([
        [0, 0],
        [0.056 * S, 0],
        [0.056 * S, 0.03 * S],
        [0.044 * S, 0.045 * S],
        [0, 0.045 * S]
    ], 12), matFrame);
    beaconBase.position.set(-0.18 * S, 0.385 * S, -0.32 * S);
    const beaconDome = makeMesh('turret_status_beacon', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.18 * S, 0.44 * S, -0.32 * S);
    turretYawPivot.add(beaconBase, beaconDome);

    // Asymmetric focal accent A (Right -X): Armored Ammo Feed Drum & Brass Feed Chute
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.10 * S],
        [L.rDrum * 0.88, -0.10 * S],
        [L.rDrum, -0.075 * S],
        [L.rDrum, 0.075 * S],
        [L.rDrum * 0.88, 0.10 * S],
        [0, 0.10 * S]
    ], 18));
    const ammoDrum = markNamedPart(makeMesh('turret_ammo_drum', drumGeo, matArmor));
    ammoDrum.rotation.z = Math.PI * 0.5;
    ammoDrum.position.set(-(L.trunnionHalfW + 0.13 * S), 0.25 * S, -0.04 * S);
    turretYawPivot.add(ammoDrum);
    drumGeo.dispose();

    const feedChute = makeStrutBetween(
        'turret_ammo_feed_chute',
        [-(L.trunnionHalfW + 0.08 * S), 0.29 * S, 0.01 * S],
        [-0.18 * S, 0.34 * S, 0.02 * S],
        [0.042 * S, 0.036 * S],
        matBrass,
        { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
    );
    markNamedPart(feedChute);

    // Asymmetric focal accent B (Left +X): Optical Target Acquisition Pod & Comms Whip Antenna
    const sensorPod = markNamedPart(makeMesh(
        'turret_sensor_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.22 * S, 0.026 * S, 2, L.smooth)),
        matFrame
    ));
    sensorPod.position.set(L.trunnionHalfW + 0.075 * S, 0.45 * S, -0.03 * S);
    turretYawPivot.add(sensorPod);

    const lensBezel = makeMesh('turret_sensor_bezel', makeLatheProfile([
        [0, 0],
        [L.rLens * 1.24, 0],
        [L.rLens * 1.24, 0.04 * S],
        [L.rLens * 1.04, 0.055 * S],
        [0, 0.055 * S]
    ], 14), matSteel);
    lensBezel.rotation.x = Math.PI * 0.5;
    lensBezel.position.set(L.trunnionHalfW + 0.075 * S, 0.45 * S, 0.075 * S);
    turretYawPivot.add(lensBezel);

    const sensorEye = makeMesh('turret_sensor_eye', new THREE.SphereGeometry(L.rLens * 0.62, 10, 8), matGlow, false);
    sensorEye.position.set(L.trunnionHalfW + 0.075 * S, 0.45 * S, 0.118 * S);
    const sensorGlass = makeMesh('turret_sensor_glass', new THREE.SphereGeometry(L.rLens * 0.92, 12, 8), matGlass, false);
    sensorGlass.scale.set(1, 1, 0.42);
    sensorGlass.position.set(L.trunnionHalfW + 0.075 * S, 0.45 * S, 0.128 * S);
    turretYawPivot.add(sensorEye, sensorGlass);

    makeStrutBetween(
        'turret_comms_antenna',
        [L.trunnionHalfW + 0.10 * S, 0.52 * S, -0.10 * S],
        [L.trunnionHalfW + 0.16 * S, 0.86 * S, -0.18 * S],
        [0.014 * S, 0.005 * S],
        matSteel,
        { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
    );

    // ---- 3. Elevating Gun Receiver (barrel_pitch_pivot: X-Axis Pitch) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0.02 * S], {
        role: 'turret_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 8] }
    }));

    const receiverMesh = markNamedPart(makeMesh(
        'turret_gun_receiver',
        bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recD, 0.028 * S, 2, L.smooth)),
        matArmor
    ));
    receiverMesh.position.set(0, 0, 0);
    barrelPitchPivot.add(receiverMesh);

    const sightRail = makeMesh(
        'turret_coaxial_sight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.075 * S, 0.30 * S, 0.016 * S, 2, L.smooth)),
        matFrame
    );
    sightRail.position.set(0, L.recH * 0.5 + 0.032 * S, 0.02 * S);
    barrelPitchPivot.add(sightRail);

    const sightGlow = makeMesh('turret_sight_reticle', new THREE.SphereGeometry(0.022 * S, 8, 8), matGlow, false);
    sightGlow.position.set(0, L.recH * 0.5 + 0.035 * S, 0.168 * S);
    barrelPitchPivot.add(sightGlow);

    for (const sgn of [-1, 1]) {
        const louver = makeMesh(
            `turret_receiver_louver_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.035 * S, 0.12 * S, 0.24 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        louver.position.set(sgn * (L.recW * 0.5 + 0.008 * S), 0, -0.04 * S);
        barrelPitchPivot.add(louver);
    }

    // Coupled hydraulic elevation piston spanning turretYawPivot -> barrelPitchPivot
    buildTelescopingPiston(
        'turret_elev_piston',
        turretYawPivot,
        [0, 0.155 * S, 0.22 * S],
        barrelPitchPivot,
        [0, -L.recH * 0.5 + 0.01 * S, 0.16 * S],
        [0.032 * S, 0.018 * S],
        { cylinder: matFrame, rod: matSteel },
        { embed: 0.018 * S, maxStrokeRatio: 0.65 }
    );

    // Optional Armored Blast Shield (structure toggle)
    if (hasBlastShield) {
        const shieldCenter = markNamedPart(makeMesh(
            'turret_blast_shield_center',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.36 * S, 0.05 * S, 0.016 * S, 2, L.smooth)),
            matArmor
        ));
        shieldCenter.position.set(0, 0.04 * S, 0.245 * S);
        barrelPitchPivot.add(shieldCenter);

        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.32 * S, 0.045 * S, 0.014 * S, 2, L.smooth));
        const rivetGeo = new THREE.SphereGeometry(0.014 * S, 6, 6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = makeMesh(`turret_blast_shield_wing_${tag}`, wingGeo, matFrame);
            wing.position.set(sgn * 0.295 * S, 0.035 * S, 0.205 * S);
            wing.rotation.y = -sgn * 0.42;
            barrelPitchPivot.add(wing);

            for (const ry of [-0.11, 0.17]) {
                const riv = makeMesh(`turret_shield_rivet_${tag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(sgn * 0.18 * S, ry * S, 0.27 * S);
                barrelPitchPivot.add(riv);
            }
        }
        wingGeo.dispose();
        rivetGeo.dispose();

        const matShieldDecal = makeCanvasDecal('mat_turret_shield_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = pal.stencil;
            ctx2d.font = 'bold 64px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('04', w * 0.5, h * 0.54, w * 0.8);
            ctx2d.fillStyle = '#D98E2B';
            ctx2d.fillRect(w * 0.14, h * 0.72, w * 0.72, 22);
        }, { width: 256, height: 128 });
        mountSurfaceDecal('turret_shield_number', shieldCenter, matShieldDecal, [0.22 * S, 0.11 * S], {
            face: '+z',
            offsetUV: [0, 0.105 * S],
            surfaceOffset: 0.005 * S,
            parent: barrelPitchPivot
        });
    }

    // ---- 4. Recoil Slide & Configurable Barrel Cluster (recoil_pivot: Prismatic -Z) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.recoilStartZ], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] },
        defaultOpenRatio: 0
    }));

    const shroudCollar = markNamedPart(makeMesh(
        'turret_recoil_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.18 * S, 0.24 * S, 0.022 * S, 2, L.smooth)),
        matFrame
    ));
    shroudCollar.position.set(0, 0, 0.02 * S);
    recoilPivot.add(shroudCollar);

    const barrelOffsets = barrelConfig === 'single'
        ? [[0, 0]]
        : barrelConfig === 'twin'
            ? [[-0.082 * S, 0], [0.082 * S, 0]]
            : [[-0.074 * S, 0.058 * S], [0.074 * S, 0.058 * S], [-0.074 * S, -0.058 * S], [0.074 * S, -0.058 * S]];

    const barrelProfileGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.06 * S],
        [L.rBarrel * 1.45, -0.06 * S],
        [L.rBarrel * 1.45, L.barrelLen * 0.34],
        [L.rBarrel * 1.18, L.barrelLen * 0.38],
        [L.rBarrel * 1.05, L.barrelLen * 0.94],
        [L.rBarrel * 1.32, L.barrelLen],
        [L.rBarrel * 1.32, L.barrelTotalLen - 0.02 * S],
        [L.rBarrel * 1.02, L.barrelTotalLen],
        [0, L.barrelTotalLen]
    ], lodSeg(14, 10)));
    barrelProfileGeo.rotateX(Math.PI * 0.5);

    const boreGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.72, 0],
        [L.rBarrel * 0.72, 0.012 * S],
        [0, 0.012 * S]
    ], 10);
    boreGeo.rotateX(Math.PI * 0.5);

    const glowRingGeo = new THREE.TorusGeometry(L.rBarrel * 1.24, 0.009 * S, 8, 16);

    for (const [idx, [bx, by]] of barrelOffsets.entries()) {
        const bMesh = markNamedPart(makeMesh(`turret_barrel_${idx + 1}`, barrelProfileGeo, matSteel));
        bMesh.position.set(bx, by, 0);
        recoilPivot.add(bMesh);

        const bore = makeMesh(`turret_barrel_bore_${idx + 1}`, boreGeo, matBase);
        bore.position.set(bx, by, L.barrelTotalLen - 0.004 * S);
        recoilPivot.add(bore);

        const ring = makeMesh(`turret_thermal_ring_${idx + 1}`, glowRingGeo, matGlow, false);
        ring.position.set(bx, by, L.barrelLen * 0.92);
        recoilPivot.add(ring);
    }
    barrelProfileGeo.dispose();
    boreGeo.dispose();
    glowRingGeo.dispose();

    if (barrelConfig !== 'single') {
        const clampW = (barrelConfig === 'twin' ? 0.25 : 0.23) * S;
        const clampH = (barrelConfig === 'twin' ? 0.11 : 0.20) * S;
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(clampW, clampH, 0.065 * S, 0.014 * S, 2, L.smooth));
        const clampMid = makeMesh('turret_barrel_clamp_mid', clampGeo, matBrass);
        clampMid.position.set(0, 0, L.barrelLen * 0.48);
        const clampFwd = makeMesh('turret_barrel_clamp_fwd', clampGeo, matFrame);
        clampFwd.position.set(0, 0, L.barrelLen * 0.84);
        recoilPivot.add(clampMid, clampFwd);
        clampGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelTotalLen + 0.02 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('port_a', animGroup, [-0.51 * S, 0.20 * S, -0.30 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider([plinthMesh, pedMesh, slewBaseMesh, juncBox], {
        name: 'col_turret_base',
        type: 'box',
        parentNode: animGroup,
        layer: 'mechanism'
    });
    addAutoCollider(turretYawPivot, {
        name: 'col_turret_head',
        type: 'box',
        parentNode: turretYawPivot,
        layer: 'mechanism'
    });
    addAutoCollider(recoilPivot, {
        name: 'col_turret_barrels',
        type: 'capsule',
        axis: 'z',
        parentNode: recoilPivot,
        layer: 'mechanism'
    });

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