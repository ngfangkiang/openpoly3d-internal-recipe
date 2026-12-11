// Asset: mech_jetpack_unit | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-duty sci-fi mech jetpack unit with twin gimbaled vector thrusters,
// folding aerospace stabilizer fins, recessed arc-reactor core, asymmetric sensor mast & pressure gauge.

export const meta = {
    id: 'mech_jetpack_unit',
    name: 'Mech Jetpack Unit',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.48,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'vector_thrusters', 'articulated_fins'],
    sceneTags: ['jetpack', 'mech', 'scifi', 'backpack', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'vanguard_white',
            options: ['vanguard_white', 'hazard_industrial', 'stealth_obsidian']
        },
        strapMode: {
            type: 'select',
            group: 'structure',
            default: 'tucked',
            options: ['tucked', 'worn']
        },
        pauldronsTier: {
            type: 'number',
            group: 'proportion',
            default: 2,
            min: 1,
            max: 3,
            step: 1
        },
        hasStabilizerFins: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.2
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
            label: 'Vanguard Standard',
            values: { colorway: 'vanguard_white', strapMode: 'tucked', pauldronsTier: 2, hasStabilizerFins: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stealth Compact',
            values: { colorway: 'stealth_obsidian', strapMode: 'tucked', pauldronsTier: 1, hasStabilizerFins: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Boost Deployed',
            values: { colorway: 'hazard_industrial', strapMode: 'worn', pauldronsTier: 3, hasStabilizerFins: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Afterburner',
            values: { colorway: 'stealth_obsidian', strapMode: 'tucked', pauldronsTier: 2, hasStabilizerFins: true, openAmount: 1.0, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Industrial Harness',
            values: { colorway: 'hazard_industrial', strapMode: 'worn', pauldronsTier: 1, hasStabilizerFins: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cyber_trooper_hero', 'tactical_mech_helm', 'plasma_thruster_fx', 'mecha_wing_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'hazard_industrial', 'stealth_obsidian'], 'vanguard_white');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasStabilizerFins = options.hasStabilizerFins !== undefined ? Boolean(options.hasStabilizerFins) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pauldronsTier, hasStabilizerFins, openAmount, nightMode, scale: S });

    const PALETTES = {
        vanguard_white: {
            armor: '#E6ECF2',
            accent: '#2F6FD6',
            trim: '#3A414A',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            strap: '#2E333B',
            core: '#00E5FF'
        },
        hazard_industrial: {
            armor: '#E59F28',
            accent: '#C93B4B',
            trim: '#32373F',
            metal: '#9CA8B4',
            brass: '#C88D36',
            strap: '#4A3C2E',
            core: '#FF9E2C'
        },
        stealth_obsidian: {
            armor: '#363D47',
            accent: '#525964',
            trim: '#22262C',
            metal: '#7E8A98',
            brass: '#B88940',
            strap: '#1E2228',
            core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        backClearZ: Math.max(0.032 * S, (clr.backClearZ || 0.035) * S),
        packW: 0.34 * S,
        packH: 0.44 * S,
        packD: 0.18 * S,
        podX: (0.175 + (pauldronsTier - 1) * 0.012) * S,
        rTank: 0.068 * S,
        tankH: 0.34 * S,
        rBellTop: 0.044 * S,
        rBellRim: 0.064 * S,
        bellH: 0.145 * S,
        rCore: 0.052 * S,
        rGauge: 0.038 * S,
        finSpan: 0.28 * S,
        finChord: 0.17 * S,
        swayY: 0.08 * S
    });

    const matArmor = makeMat('mat_jetpack_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.08,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matAccent = makeMat('mat_jetpack_accent', 'secondary_trim', {
        color: pal.accent,
        roughness: 0.48,
        metalness: 0.10,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_jetpack_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.78,
        metalness: 0.04,
        microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_jetpack_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_jetpack_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matStrap = makeMat('mat_jetpack_strap', 'cloth_accent', {
        color: pal.strap,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matGlass = makeMat('mat_jetpack_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matCore = makeMat('mat_jetpack_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.35,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalStencil = makeCanvasDecal('decal_unit_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(16, 20, w - 32, 34);
        ctx.fillStyle = '#FF9E2C';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(22 + i * 38, 54);
            ctx.lineTo(40 + i * 38, 20);
            ctx.lineTo(54 + i * 38, 20);
            ctx.lineTo(36 + i * 38, 54);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E232A';
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-IV', w * 0.5, h * 0.56, w - 32);
        ctx.fillStyle = '#2F6FD6';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('THRUST UNIT 07', w * 0.5, h * 0.82, w - 36);
    }, { width: 256, height: 192, roughness: 0.52, metalness: 0.05 });

    const decalGauge = makeCanvasDecal('decal_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#171C22';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, Math.PI * 0.75, Math.PI * 1.95);
        ctx.stroke();
        ctx.strokeStyle = '#FF3B6B';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, Math.PI * 1.95, Math.PI * 2.25);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.56, cy - r * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.55, r * 1.2);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.24,
        metalness: 0.05,
        emissive: '#00E5FF',
        emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: '#00E5FF',
        dayEmissiveIntensity: 0.18,
        nightEmissive: '#00E5FF',
        nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        if (matByName.mat_jetpack_armor) matByName.mat_jetpack_armor.color.set(p.armor);
        if (matByName.mat_jetpack_accent) matByName.mat_jetpack_accent.color.set(p.accent);
        if (matByName.mat_jetpack_trim) matByName.mat_jetpack_trim.color.set(p.trim);
        if (matByName.mat_jetpack_metal) matByName.mat_jetpack_metal.color.set(p.metal);
        if (matByName.mat_jetpack_brass) matByName.mat_jetpack_brass.color.set(p.brass);
        if (matByName.mat_jetpack_strap) matByName.mat_jetpack_strap.color.set(p.strap);
        if (matByName.mat_jetpack_core) {
            matByName.mat_jetpack_core.color.set(p.core);
            setDayEmissive(matByName.mat_jetpack_core, p.core, 0.35);
            setNightEmissive(matByName.mat_jetpack_core, p.core, 1.45);
        }
    });

    // --- 1. Back-Mount Dock & Harness (Static on animGroup, z = 0 facing -Z) ---
    const mountPlate = markNamedPart(makeMesh(
        'mount_dock_plate',
        makeRoundedBox(0.24 * S, 0.32 * S, 0.036 * S, 0.012 * S, 2, 2.4),
        matTrim
    ));
    mountPlate.position.set(0, 0.01 * S, 0.018 * S);
    animGroup.add(mountPlate);

    const spineClamp = makeMesh(
        'mount_spine_clamp',
        makeRoundedBox(0.11 * S, 0.24 * S, 0.030 * S, 0.010 * S, 2, 2.5),
        matMetal
    );
    spineClamp.position.set(0, 0.01 * S, 0.032 * S);
    animGroup.add(spineClamp);

    for (const [bx, by] of [[-0.085, 0.11], [0.085, 0.11], [-0.085, -0.09], [0.085, -0.09]]) {
        const bolt = makeMesh(
            `mount_bolt_${bx < 0 ? 'l' : 'r'}_${by > 0 ? 'top' : 'bot'}`,
            makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0.010 * S, 0.018 * S], [0, 0.018 * S]], 8),
            matBrass
        );
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(bx * S, by * S, 0.026 * S);
        animGroup.add(bolt);
    }

    if (strapMode === 'worn') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const strapGeo = makeTorsoConformedStrap(
                clr,
                [sgn * 0.105 * S, 0.135 * S, 0.018 * S],
                [sgn * 0.115 * S, -0.115 * S, 0.018 * S],
                {
                    mode: 'over_shoulder',
                    strapWidth: 0.042 * S,
                    strapThick: 0.012 * S,
                    inBackMountSpace: true
                }
            );
            const strapMesh = markNamedPart(makeMesh(`harness_strap_${side}`, strapGeo, matStrap));
            animGroup.add(strapMesh);

            const anchorTab = makeMesh(
                `harness_anchor_${side}`,
                makeRoundedBox(0.052 * S, 0.034 * S, 0.024 * S, 0.008 * S, 2, 2.4),
                matMetal
            );
            anchorTab.position.set(sgn * 0.105 * S, 0.135 * S, 0.024 * S);
            animGroup.add(anchorTab);
        }
    }

    // --- 2. Main Articulated Pack Body (pack_sway_pivot) ---
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.backClearZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const hullY = -0.06 * S;
    const hullZ = L.packD * 0.48;

    const mainHull = markNamedPart(makeMesh(
        'chassis_main_hull',
        makeRoundedBox(L.packW, L.packH, L.packD, 0.028 * S, 3, 2.45, 0.90),
        matArmor
    ));
    mainHull.position.set(0, hullY, hullZ);
    packSwayPivot.add(mainHull);

    const upperCowl = makeMesh(
        'chassis_upper_cowl',
        makeRoundedBox(L.packW * 0.86, 0.13 * S, L.packD * 0.96, 0.024 * S, 2, 2.5, 0.88),
        matAccent
    );
    upperCowl.position.set(0, hullY + L.packH * 0.36, hullZ + 0.012 * S);
    packSwayPivot.add(upperCowl);

    const lowerDiffuser = makeMesh(
        'chassis_lower_diffuser',
        makeRoundedBox(L.packW * 0.84, 0.10 * S, L.packD * 0.82, 0.020 * S, 2, 2.35, 1.08),
        matTrim
    );
    lowerDiffuser.position.set(0, hullY - L.packH * 0.42, hullZ - 0.008 * S);
    packSwayPivot.add(lowerDiffuser);

    // Bridge struts firmly embedding pack_sway_pivot into mount_dock_plate
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        makeStrutBetween(
            `dock_link_strut_${side}`,
            [sgn * 0.08 * S, hullY + 0.04 * S, 0.02 * S],
            [sgn * 0.08 * S, hullY + 0.04 * S, -0.025 * S],
            [0.016 * S, 0.016 * S],
            matMetal,
            { embed: 0.015 * S, radialSeg: 8, parent: packSwayPivot }
        );
    }

    // Recessed Front Reactor Bay on +Z outer face
    const reactorBay = makeMesh(
        'reactor_recess_bay',
        makeRecessedPanel(0.17 * S, 0.18 * S, 0.036 * S, 0.022 * S, 0.024 * S, 0.006 * S, { face: '+z' }),
        matTrim
    );
    reactorBay.position.set(0, hullY - 0.02 * S, hullZ + L.packD * 0.5 + 0.012 * S);
    packSwayPivot.add(reactorBay);

    // Unit Stencil Decal on upper front cowling
    mountSurfaceDecal('decal_cowl_unit', upperCowl, decalStencil, [0.15 * S, 0.095 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: packSwayPivot
    });

    // Recessed Top Radiator Bay (+Y face) beneath articulated vent lid
    const topVentBay = makeMesh(
        'top_radiator_bay',
        makeRecessedPanel(0.18 * S, 0.032 * S, 0.11 * S, 0.020 * S, 0.022 * S, 0.005 * S, { face: '+y' }),
        matTrim
    );
    topVentBay.position.set(0, hullY + L.packH * 0.50 + 0.008 * S, hullZ + 0.004 * S);
    packSwayPivot.add(topVentBay);

    for (let i = -1; i <= 1; i++) {
        const heatFin = makeMesh(
            `radiator_glow_fin_${i + 2}`,
            makeRoundedBox(0.12 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.2),
            matCore,
            false
        );
        heatFin.position.set(0, hullY + L.packH * 0.50 + 0.006 * S, hullZ + 0.004 * S + i * 0.022 * S);
        packSwayPivot.add(heatFin);
    }

    // Articulated Top Vent Lid (flap_lid_pivot)
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, hullY + L.packH * 0.52, hullZ - 0.052 * S], {
        role: 'vent_flap',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-70, 0] },
        defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 0.95, 0, 0] });
    const ventLidPlate = makeMesh(
        'vent_lid_armor',
        makeRoundedBox(0.195 * S, 0.024 * S, 0.125 * S, 0.008 * S, 2, 2.4),
        matArmor
    );
    ventLidPlate.position.set(0, 0.014 * S, 0.056 * S);
    const ventLidHandle = makeMesh(
        'vent_lid_handle',
        makeRoundedBox(0.08 * S, 0.014 * S, 0.016 * S, 0.005 * S, 2, 2.3),
        matMetal
    );
    ventLidHandle.position.set(0, 0.028 * S, 0.102 * S);
    flapLidOffset.add(ventLidPlate, ventLidHandle);

    // --- 3. Spinning Energy Core (core_pivot) ---
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, hullY - 0.02 * S, hullZ + L.packD * 0.5 + 0.018 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRing = makeMesh(
        'reactor_core_ring',
        makeLatheProfile([
            [0.032 * S, -0.012 * S],
            [L.rCore, -0.012 * S],
            [L.rCore, 0.012 * S],
            [0.032 * S, 0.012 * S],
            [0.032 * S, -0.012 * S]
        ], 16),
        matBrass
    );
    coreRing.rotation.x = Math.PI * 0.5;
    const coreGem = makeMesh(
        'reactor_core_plasma',
        makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 1)),
        matCore,
        false
    );
    coreGem.scale.set(1, 1, 0.55);
    const coreLens = makeMesh(
        'reactor_core_lens',
        makeLatheProfile([[0, 0], [0.044 * S, 0], [0.042 * S, 0.012 * S], [0.024 * S, 0.018 * S], [0, 0.020 * S]], 16),
        matGlass,
        false
    );
    coreLens.rotation.x = Math.PI * 0.5;
    coreLens.position.set(0, 0, 0.008 * S);
    corePivot.add(coreRing, coreGem, coreLens);

    for (let k = 0; k < 3; k++) {
        const ang = (k * Math.PI * 2) / 3;
        const vane = makeMesh(
            `reactor_vane_${k + 1}`,
            makeRoundedBox(0.014 * S, 0.036 * S, 0.012 * S, 0.004 * S, 2, 2.2),
            matMetal
        );
        vane.position.set(Math.cos(ang) * 0.038 * S, Math.sin(ang) * 0.038 * S, 0.004 * S);
        vane.rotation.z = ang;
        corePivot.add(vane);
    }

    // --- 4. Twin Pressurized Fuel Pods & Gimbaled Vector Thrusters (Back-Mount: -X=Left, +X=Right) ---
    const tankProfile = [
        [0, -L.tankH * 0.5],
        [L.rTank * 0.62, -L.tankH * 0.48],
        [L.rTank, -L.tankH * 0.36],
        [L.rTank, L.tankH * 0.36],
        [L.rTank * 0.78, L.tankH * 0.47],
        [L.rTank * 0.42, L.tankH * 0.52],
        [0, L.tankH * 0.53]
    ];
    const bellProfile = [
        [0, 0.012 * S],
        [L.rBellTop * 0.75, 0.012 * S],
        [L.rBellTop, -0.015 * S],
        [L.rBellTop * 0.88, -0.045 * S],
        [L.rBellRim * 0.92, -L.bellH * 0.72],
        [L.rBellRim, -L.bellH],
        [L.rBellRim * 0.82, -L.bellH],
        [L.rBellTop * 0.64, -0.038 * S],
        [0, -0.030 * S]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const podX = sgn * L.podX;
        const podY = hullY - 0.01 * S;
        const podZ = hullZ + 0.018 * S;

        const fuelTank = markNamedPart(makeMesh(`fuel_tank_${side}`, makeLatheProfile(tankProfile, 18), matArmor));
        fuelTank.position.set(podX, podY, podZ);
        packSwayPivot.add(fuelTank);

        // Shoulder intake scoop atop each fuel pod
        const intakeScoop = makeMesh(
            `intake_scoop_${side}`,
            makeRoundedBox(L.rTank * 1.35, 0.072 * S, L.rTank * 1.45, 0.016 * S, 2, 2.4, 0.86),
            matTrim
        );
        intakeScoop.position.set(podX, podY + L.tankH * 0.48, podZ + 0.008 * S);
        packSwayPivot.add(intakeScoop);

        // Twin retaining collar rings around each fuel pod
        for (const [idx, bandY] of [-0.08, 0.09].entries()) {
            const band = makeMesh(
                `tank_band_${side}_${idx + 1}`,
                makeLatheProfile([
                    [0, -0.014 * S],
                    [L.rTank + 0.009 * S, -0.014 * S],
                    [L.rTank + 0.009 * S, 0.014 * S],
                    [0, 0.014 * S]
                ], 18),
                matMetal
            );
            band.position.set(podX, podY + bandY * S, podZ);
            packSwayPivot.add(band);
        }

        // Structural pylon bridging fuel pod into main chassis
        makeStrutBetween(
            `tank_pylon_top_${side}`,
            [sgn * L.packW * 0.36, podY + 0.09 * S, hullZ],
            [podX, podY + 0.09 * S, podZ],
            [0.020 * S, 0.018 * S],
            matTrim,
            { embed: 0.018 * S, radialSeg: 8, parent: packSwayPivot }
        );
        makeStrutBetween(
            `tank_pylon_bot_${side}`,
            [sgn * L.packW * 0.36, podY - 0.08 * S, hullZ],
            [podX, podY - 0.08 * S, podZ],
            [0.020 * S, 0.018 * S],
            matTrim,
            { embed: 0.018 * S, radialSeg: 8, parent: packSwayPivot }
        );

        // Flexible pressurized fuel conduit from upper chassis to fuel pod
        const hoseGeo = makeTaperedTube([
            [sgn * 0.085 * S, hullY + 0.14 * S, hullZ + L.packD * 0.36],
            [sgn * 0.135 * S, hullY + 0.17 * S, hullZ + L.packD * 0.56],
            [podX - sgn * 0.018 * S, podY + 0.11 * S, podZ + 0.036 * S]
        ], [0.013 * S, 0.013 * S, 0.011 * S], 12, 8);
        packSwayPivot.add(makeMesh(`fuel_hose_${side}`, hoseGeo, matBrass));

        // Gimbaled Vector Thruster Nozzle Pivot
        const thrusterPivot = markNamedPart(mountPivotAtLocal(`thruster_${side}_pivot`, packSwayPivot, [podX, podY - L.tankH * 0.48, podZ], {
            role: 'thruster_gimbal',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: sgn < 0 ? [-20, 15] : [-15, 20] },
            defaultOpenRatio: openAmount
        }));
        const thrusterOffset = makeOffsetGroup(thrusterPivot, `thruster_offset_${side}`, {
            rot: [openAmount * 0.42, 0, sgn * openAmount * 0.14]
        });

        const gimbalBall = makeMesh(
            `thruster_gimbal_${side}`,
            makeRoundedBox(L.rBellTop * 1.65, 0.048 * S, L.rBellTop * 1.65, 0.018 * S, 2, 2.5),
            matBrass
        );
        const nozzleBell = markNamedPart(makeMesh(`thruster_bell_${side}`, makeLatheProfile(bellProfile, 20), matMetal));
        const innerCore = makeMesh(
            `thruster_core_${side}`,
            makeLatheProfile([
                [0, -0.032 * S],
                [L.rBellTop * 0.58, -0.038 * S],
                [L.rBellRim * 0.62, -L.bellH * 0.86],
                [0, -L.bellH * 0.72]
            ], 14),
            matCore,
            false
        );

        // Twin vectoring vane petals on outer bell
        const petalOuter = makeMesh(
            `thruster_petal_${side}`,
            makeRoundedBox(0.018 * S, 0.088 * S, 0.046 * S, 0.006 * S, 2, 2.3),
            matAccent
        );
        petalOuter.position.set(sgn * (L.rBellRim * 0.88), -L.bellH * 0.56, 0);
        petalOuter.rotation.z = sgn * 0.18;

        thrusterOffset.add(gimbalBall, nozzleBell, innerCore, petalOuter);

        // Thruster VFX socket mounted on moving thrusterOffset
        addSocket(`thruster_fx_${side}`, thrusterOffset, [0, -L.bellH, 0], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });
    }

    // --- 5. Hero Asymmetry: Left (-X) Comm Antenna Mast & Right (+X) Pressure Gauge Pod ---
    const antennaBase = makeMesh(
        'comm_antenna_base',
        makeRoundedBox(0.048 * S, 0.056 * S, 0.048 * S, 0.012 * S, 2, 2.4),
        matTrim
    );
    antennaBase.position.set(-L.packW * 0.38, hullY + L.packH * 0.48, hullZ - 0.015 * S);
    const antennaMast = makeMesh(
        'comm_antenna_mast',
        makeTaperedTube([[0, 0, 0], [-0.025 * S, 0.21 * S, -0.020 * S]], [0.010 * S, 0.004 * S], 8, 8),
        matMetal
    );
    antennaMast.position.copy(antennaBase.position);
    const antennaBeacon = makeMesh(
        'comm_antenna_beacon',
        makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 1)),
        matCore,
        false
    );
    antennaBeacon.position.set(
        antennaBase.position.x - 0.025 * S,
        antennaBase.position.y + 0.21 * S,
        antennaBase.position.z - 0.020 * S
    );
    packSwayPivot.add(antennaBase, antennaMast, antennaBeacon);

    const gaugePod = makeMesh(
        'pressure_gauge_pod',
        makeLatheProfile([
            [0, -0.024 * S],
            [L.rGauge, -0.024 * S],
            [L.rGauge * 1.08, -0.012 * S],
            [L.rGauge * 1.08, 0.016 * S],
            [L.rGauge * 0.92, 0.024 * S],
            [0, 0.024 * S]
        ], 16),
        matBrass
    );
    gaugePod.rotation.x = Math.PI * 0.5;
    gaugePod.position.set(L.packW * 0.34, hullY - 0.14 * S, hullZ + L.packD * 0.5 + 0.010 * S);
    packSwayPivot.add(gaugePod);

    mountSurfaceDecal('decal_gauge_face', gaugePod, decalGauge, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: gaugePod
    });

    // --- 6. Optional Folding Aerospace Stabilizer Fins (hasStabilizerFins) ---
    if (hasStabilizerFins) {
        const finPts = [
            [0, -0.045 * S],
            [L.finSpan * 0.92, 0.055 * S],
            [L.finSpan, 0.010 * S],
            [L.finSpan * 0.78, -L.finChord * 0.62],
            [0.02 * S, -L.finChord * 0.56]
        ];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, packSwayPivot, [
                sgn * (L.packW * 0.44),
                hullY + L.packH * 0.24,
                hullZ + 0.025 * S
            ], {
                role: 'stabilizer_fin',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z', 'y'],
                limitsDeg: {
                    z: sgn < 0 ? [-55, 10] : [-10, 55],
                    y: sgn < 0 ? [-25, 15] : [-15, 25]
                },
                defaultOpenRatio: openAmount
            }));
            const finOffset = makeOffsetGroup(finPivot, `fin_offset_${side}`, {
                rot: [0, sgn * (-0.16 + openAmount * 0.20), sgn * (-0.32 + openAmount * 0.52)]
            });

            const hingeKnuckle = makeMesh(
                `fin_knuckle_${side}`,
                makeRoundedBox(0.052 * S, 0.068 * S, 0.054 * S, 0.014 * S, 2, 2.4),
                matMetal
            );
            const mirroredPts = finPts.map(([px, py]) => [sgn * px, py]);
            const finBlade = markNamedPart(makeMesh(
                `stabilizer_fin_${side}`,
                makeBeveledExtrude(mirroredPts, 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S }),
                matArmor
            ));
            const finStripe = makeMesh(
                `fin_accent_stripe_${side}`,
                makeRoundedBox(L.finSpan * 0.64, 0.026 * S, 0.028 * S, 0.006 * S, 2, 2.3),
                matAccent
            );
            finStripe.position.set(sgn * L.finSpan * 0.44, -0.022 * S, 0);
            finStripe.rotation.z = sgn * 0.10;

            const finNavStrip = makeMesh(
                `fin_nav_glow_${side}`,
                makeRoundedBox(0.016 * S, 0.044 * S, 0.018 * S, 0.004 * S, 2, 2.2),
                matCore,
                false
            );
            finNavStrip.position.set(sgn * (L.finSpan * 0.94), 0.018 * S, 0);

            finOffset.add(hingeKnuckle, finBlade, finStripe, finNavStrip);

            addCollider({
                name: `col_fin_${side}`,
                type: 'box',
                parentNode: finOffset,
                center: [sgn * L.finSpan * 0.5, -0.02 * S, 0],
                halfExtents: [L.finSpan * 0.5, L.finChord * 0.45, 0.025 * S],
                layer: 'equipment'
            });
        }
    }

    // --- 7. Sockets & Colliders ---
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('top_stack', flapLidOffset, [0, 0.032 * S, 0.056 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_jetpack_body',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, hullY - 0.04 * S, hullZ],
        halfExtents: [L.podX + L.rTank, L.packH * 0.62, L.packD * 0.65],
        layer: 'equipment'
    });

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