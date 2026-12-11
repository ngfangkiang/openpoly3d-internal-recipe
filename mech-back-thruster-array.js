// Asset: mech_back_thruster_array | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Back-mounted articulated mecha thruster array with gimbaled twin main nacelles,
// optional upper vernier boosters, pop-up radiator slide, hinged coolant hatch, and asymmetric comms/fuel rig.

export const meta = {
    id: 'mech_back_thruster_array',
    name: 'Mech Back Thruster Array',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.58,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'articulated_thrusters', 'deployable_radiator'],
    sceneTags: ['mech', 'thruster', 'jetpack', 'scifi', 'back_mount', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'tactical_olive', 'obsidian_crimson'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        thrusterCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 4, step: 2 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Quad Boost',
            values: { colorway: 'vanguard_white', pauldronsTier: 2, strapMode: 'tucked', thrusterCount: 4, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Twin Pack',
            values: { colorway: 'tactical_olive', pauldronsTier: 1, strapMode: 'tucked', thrusterCount: 2, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Assault Overdrive',
            values: { colorway: 'vanguard_white', pauldronsTier: 3, strapMode: 'worn', thrusterCount: 4, openAmount: 0.8, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Afterburner',
            values: { colorway: 'obsidian_crimson', pauldronsTier: 2, strapMode: 'tucked', thrusterCount: 4, openAmount: 1.0, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Field Harness Twin',
            values: { colorway: 'tactical_olive', pauldronsTier: 2, strapMode: 'worn', thrusterCount: 2, openAmount: 0.4, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['scifi_pilot_helmet', 'mech_shoulder_railgun', 'plasma_thruster_plume_vfx', 'tactical_cyber_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'tactical_olive', 'obsidian_crimson'], 'vanguard_white');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const thrusterCount = clampInt(options.thrusterCount, 2, 4, 4) >= 3 ? 4 : 2;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, strapMode, thrusterCount, openAmount, nightMode, scale: S });

    const PALETTES = {
        vanguard_white: {
            armor: '#EEF5FB',
            trim: '#2F6FD6',
            frame: '#3A414A',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            strap: '#2E333B',
            core: '#00E5FF',
            code: 'VX-04'
        },
        tactical_olive: {
            armor: '#4D5E46',
            trim: '#C98A36',
            frame: '#343A40',
            metal: '#9AA4AE',
            brass: '#C99848',
            strap: '#4A3828',
            core: '#FF9E2C',
            code: 'TR-12'
        },
        obsidian_crimson: {
            armor: '#2D323B',
            trim: '#C93B4B',
            frame: '#1F232A',
            metal: '#A6B2BF',
            brass: '#D4A24C',
            strap: '#262930',
            core: '#FF3B6B',
            code: 'OB-09'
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

    const pauldronSpread = (pauldronsTier - 1) * 0.032 * S;
    const L = strictLayout({
        S,
        backClearZ: Math.max(0.038 * S, (clr.backClearZ || 0.036) * S),
        anchorY: 0.14 * S,
        packW: (0.34 + (pauldronsTier - 1) * 0.025) * S,
        packH: 0.44 * S,
        packD: 0.20 * S,
        packCenterY: -0.14 * S,
        packCenterZ: 0.105 * S,
        podOffsetX: 0.255 * S + pauldronSpread,
        podOffsetY: -0.06 * S,
        podOffsetZ: 0.125 * S,
        podW: 0.135 * S,
        podH: 0.28 * S,
        podD: 0.165 * S,
        rNozzleTop: 0.044 * S,
        rNozzleRim: 0.062 * S,
        nozzleH: 0.125 * S,
        rAuxRim: 0.038 * S,
        auxH: 0.092 * S,
        rCore: 0.068 * S,
        rCanister: 0.038 * S,
        canisterH: 0.19 * S,
        radiatorSlideMax: 0.115 * S,
        torsoHalfW: (clr.torsoHalfW || 0.18) * S,
        strapW: 0.038 * S,
        strapThick: 0.012 * S
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.08,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_mech_trim', 'primary_surface', {
        color: pal.trim,
        roughness: 0.42,
        metalness: 0.12,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matFrame = makeMat('mat_mech_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.72,
        metalness: 0.16,
        microKind: 'rubber',
        weathering: 'subtle'
    });
    const matMetal = makeMat('mat_mech_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_mech_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matStrap = makeMat('mat_mech_strap', 'cloth_accent', {
        color: pal.strap,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matEmissive = makeMat('mat_mech_emissive', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.35,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalUnit = makeCanvasDecal('decal_mech_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = pal.brass;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(34 + i * 74, h - 76);
            ctx.lineTo(68 + i * 74, h - 76);
            ctx.lineTo(48 + i * 74, h - 34);
            ctx.lineTo(14 + i * 74, h - 34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.40, w - 72);
        ctx.fillStyle = pal.core;
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('THRUST UNIT', w * 0.5, h * 0.65, w - 80);
    }, {
        width: 512,
        height: 256,
        roughness: 0.42,
        metalness: 0.08,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.08,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    const decalGauge = makeCanvasDecal('decal_fuel_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#181D24';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 14;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#FF3B6B' : '#EEF5FB';
            ctx.lineWidth = i % 2 === 0 ? 8 : 5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.86, cy + Math.sin(ang) * r * 0.86);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.16,
        metalness: 0.12,
        dayEmissive: '#FF9E2C',
        dayEmissiveIntensity: 0.12,
        nightEmissive: '#FF9E2C',
        nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_metal) matByName.mat_mech_metal.color.set(p.metal);
        if (matByName.mat_mech_brass) matByName.mat_mech_brass.color.set(p.brass);
        if (matByName.mat_mech_strap) matByName.mat_mech_strap.color.set(p.strap);
        if (matByName.mat_mech_emissive) {
            matByName.mat_mech_emissive.color.set(p.core);
            setDayEmissive(matByName.mat_mech_emissive, p.core, 0.35);
            setNightEmissive(matByName.mat_mech_emissive, p.core, 1.55);
        }
        if (matByName.decal_mech_unit) {
            setDayEmissive(matByName.decal_mech_unit, p.core, 0.08);
            setNightEmissive(matByName.decal_mech_unit, p.core, 0.45);
        }
    });

    // 1. Back-Mount Docking Plate & Optional Conformed Harness (mounted on animGroup at z >= 0)
    const mountPlate = markNamedPart(makeMesh(
        'mount_backplate',
        makeRoundedBox(L.packW * 0.82, L.packH * 0.80, 0.032 * S, 0.012 * S, 2, 2.4),
        matFrame
    ));
    mountPlate.position.set(0, 0, 0.016 * S);
    animGroup.add(mountPlate);

    const lumbarPad = makeMesh(
        'mount_lumbar_pad',
        makeRoundedBox(L.packW * 0.64, 0.085 * S, 0.026 * S, 0.010 * S, 2, 2.5),
        matStrap
    );
    lumbarPad.position.set(0, -L.packH * 0.33, 0.018 * S);
    animGroup.add(lumbarPad);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const latch = makeMesh(
            `mount_latch_${side}`,
            makeRoundedBox(0.055 * S, 0.075 * S, 0.038 * S, 0.010 * S, 2, 2.3),
            matBrass
        );
        latch.position.set(sgn * L.packW * 0.34, L.packH * 0.24, 0.026 * S);
        animGroup.add(latch);

        const hingePin = makeMesh(
            `mount_hinge_pin_${side}`,
            makeRoundedBox(0.044 * S, 0.044 * S, 0.052 * S, 0.012 * S, 2, 2.4),
            matMetal
        );
        hingePin.position.set(sgn * L.packW * 0.22, L.anchorY, L.backClearZ * 0.72);
        animGroup.add(hingePin);

        if (strapMode === 'worn') {
            const topAnchor = [sgn * Math.min(L.torsoHalfW * 0.68, L.packW * 0.34), L.packH * 0.32, 0.016 * S];
            const botAnchor = [sgn * Math.min(L.torsoHalfW * 0.76, L.packW * 0.38), -L.packH * 0.30, 0.016 * S];
            const strapGeo = makeTorsoConformedStrap(clr, topAnchor, botAnchor, {
                mode: 'over_shoulder',
                strapWidth: L.strapW,
                strapThick: L.strapThick,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            animGroup.add(markNamedPart(makeMesh(`harness_strap_${side}`, strapGeo, matStrap)));

            const buckle = makeMesh(
                `harness_buckle_${side}`,
                makeRoundedBox(0.048 * S, 0.032 * S, 0.024 * S, 0.008 * S, 2, 2.4),
                matBrass
            );
            buckle.position.set(topAnchor[0], topAnchor[1] - 0.015 * S, 0.024 * S);
            animGroup.add(buckle);
        }
    }

    // 2. Primary Pack Sway Pivot (strict -4 deg X cap prevents torso clip)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.anchorY, L.backClearZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const mainHull = markNamedPart(makeMesh(
        'chassis_main_hull',
        makeRoundedBox(L.packW, L.packH, L.packD, 0.028 * S, { segments: 2, smoothness: 2.35, taper: 1.09, taperAnchor: 'bottom' }),
        matArmor
    ));
    mainHull.position.set(0, L.packCenterY, L.packCenterZ);
    packSwayPivot.add(mainHull);

    // Upper shoulder yoke & lower keel diffuser
    const yokePts = [
        [-L.packW * 0.56, -0.02 * S],
        [-L.packW * 0.44, 0.068 * S],
        [L.packW * 0.44, 0.068 * S],
        [L.packW * 0.56, -0.02 * S],
        [L.packW * 0.40, -0.055 * S],
        [-L.packW * 0.40, -0.055 * S]
    ];
    const topYoke = makeMesh(
        'chassis_top_yoke',
        makeBeveledExtrude(yokePts, L.packD * 0.78, 0.012 * S, { axis: 'z', bevelSegments: 2 }),
        matTrim
    );
    topYoke.position.set(0, L.packCenterY + L.packH * 0.45, L.packCenterZ - 0.01 * S);
    packSwayPivot.add(topYoke);

    const lowerDiffuser = makeMesh(
        'chassis_lower_diffuser',
        makeRoundedBox(L.packW * 0.74, 0.095 * S, L.packD * 0.84, 0.018 * S, { segments: 2, smoothness: 2.3, taper: 0.82, taperAnchor: 'top' }),
        matFrame
    );
    lowerDiffuser.position.set(0, L.packCenterY - L.packH * 0.49, L.packCenterZ - 0.012 * S);
    packSwayPivot.add(lowerDiffuser);

    // Side recessed cooling intakes (world X/Y/Z mapping via upAxis)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const sideVent = makeMesh(
            `chassis_side_vent_${side}`,
            makeRecessedPanel(0.032 * S, L.packH * 0.42, L.packD * 0.54, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: sgn < 0 ? '-x' : '+x' }),
            matFrame
        );
        sideVent.position.set(sgn * (L.packW * 0.50 + 0.004 * S), L.packCenterY - 0.03 * S, L.packCenterZ);
        packSwayPivot.add(sideVent);
    }

    // Rear (+Z) recessed reactor housing bay + armor trim bars
    const coreBay = markNamedPart(makeMesh(
        'chassis_core_bay',
        makeRecessedPanel(L.packW * 0.62, L.packH * 0.48, 0.044 * S, 0.024 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    ));
    coreBay.position.set(0, L.packCenterY - 0.02 * S, L.packCenterZ + L.packD * 0.50 + 0.008 * S);
    packSwayPivot.add(coreBay);

    for (const yOff of [-0.145 * S, 0.135 * S]) {
        const ribBar = makeMesh(
            yOff > 0 ? 'chassis_rear_bar_top' : 'chassis_rear_bar_bot',
            makeRoundedBox(L.packW * 0.72, 0.028 * S, 0.028 * S, 0.008 * S, 2, 2.4),
            matTrim
        );
        ribBar.position.set(0, L.packCenterY + yOff, L.packCenterZ + L.packD * 0.50 + 0.012 * S);
        packSwayPivot.add(ribBar);
    }

    // 3. Central Spinning Reactor Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, L.packCenterY - 0.02 * S, L.packCenterZ + L.packD * 0.50 + 0.018 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreRingProfile = [
        [0, -0.016 * S],
        [L.rCore * 0.92, -0.016 * S],
        [L.rCore * 1.05, -0.004 * S],
        [L.rCore * 1.05, 0.010 * S],
        [L.rCore * 0.84, 0.018 * S],
        [0, 0.018 * S]
    ];
    const coreHousing = makeMesh('core_turbine_housing', makeLatheProfile(coreRingProfile, 18), matMetal);
    coreHousing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreHousing);

    const coreGem = makeMesh('core_plasma_gem', makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.62, 1)), matEmissive, false);
    coreGem.scale.set(1, 1, 0.55);
    coreGem.position.set(0, 0, 0.016 * S);
    corePivot.add(coreGem);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const vane = makeMesh(`core_vane_${i + 1}`, makeRoundedBox(0.018 * S, L.rCore * 0.72, 0.016 * S, 0.004 * S, 2, 2.3), matBrass);
        vane.position.set(Math.cos(ang) * L.rCore * 0.58, Math.sin(ang) * L.rCore * 0.58, 0.016 * S);
        vane.rotation.z = ang + Math.PI * 0.5;
        corePivot.add(vane);
    }

    // 4. Prismatic Slide Radiator Core (pouch_slide_pivot)
    const radiatorPivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, L.packCenterY + L.packH * 0.44, L.packCenterZ - 0.005 * S], {
        role: 'radiator_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.radiatorSlideMax] },
        defaultOpenRatio: openAmount
    }));
    const radiatorHost = makeOffsetGroup(radiatorPivot, 'pouch_slide_offset', {
        rot: [0, 0, 0],
        pos: [0, openAmount * L.radiatorSlideMax, 0]
    });

    const radiatorSpine = makeMesh('radiator_spine_block', makeRoundedBox(L.packW * 0.46, 0.13 * S, 0.088 * S, 0.014 * S, 2, 2.3), matFrame);
    radiatorSpine.position.set(0, -0.02 * S, 0);
    radiatorHost.add(radiatorSpine);

    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`radiator_heat_fin_${i + 1}`, makeRoundedBox(L.packW * 0.54, 0.014 * S, 0.098 * S, 0.004 * S, 2, 2.2), matBrass);
        fin.position.set(0, -0.048 * S + i * 0.030 * S, 0);
        radiatorHost.add(fin);
    }
    const radiatorGlow = makeMesh('radiator_plasma_bar', makeRoundedBox(L.packW * 0.36, 0.020 * S, 0.096 * S, 0.006 * S, 2, 2.4), matEmissive, false);
    radiatorGlow.position.set(0, 0.032 * S, 0.006 * S);
    radiatorHost.add(radiatorGlow);

    // 5. Hinged Top Coolant Maintenance Lid (flap_lid_pivot at upper-rear rim)
    const lidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.packCenterY + L.packH * 0.48, L.packCenterZ - L.packD * 0.24], {
        role: 'coolant_hatch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const lidHost = makeOffsetGroup(lidPivot, 'flap_lid_offset', {
        rot: [-openAmount * 1.15, 0, 0],
        pos: [0, 0, 0]
    });

    const hatchLid = markNamedPart(makeMesh('coolant_hatch_lid', makeRoundedBox(L.packW * 0.62, 0.032 * S, L.packD * 0.72, 0.010 * S, 2, 2.3), matArmor));
    hatchLid.position.set(0, 0.018 * S, L.packD * 0.34);
    lidHost.add(hatchLid);

    const hatchHandle = makeMesh('coolant_hatch_handle', makeRoundedBox(0.08 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.4), matMetal);
    hatchHandle.position.set(0, 0.036 * S, L.packD * 0.62);
    lidHost.add(hatchHandle);

    mountSurfaceDecal('decal_hatch_serial', hatchLid, decalUnit, [L.packW * 0.46, L.packD * 0.44], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: lidHost
    });

    // 6. Articulated Twin Main Thruster Nacelles (Back-Mount Handedness: _l_ on -X, _r_ on +X)
    const nozzleProfile = [
        [0, 0],
        [L.rNozzleTop, 0],
        [L.rNozzleTop * 0.86, -L.nozzleH * 0.28],
        [L.rNozzleRim, -L.nozzleH * 0.92],
        [L.rNozzleRim * 0.92, -L.nozzleH],
        [0, -L.nozzleH * 0.82]
    ];
    const throatProfile = [
        [0, -L.nozzleH * 0.22],
        [L.rNozzleTop * 0.68, -L.nozzleH * 0.30],
        [L.rNozzleRim * 0.74, -L.nozzleH * 0.90],
        [0, -L.nozzleH * 0.72]
    ];
    const finShapePts = [
        [0, 0.08 * S],
        [0.095 * S, 0.16 * S],
        [0.115 * S, -0.06 * S],
        [0.02 * S, -0.11 * S]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const podPos = [sgn * L.podOffsetX, L.podOffsetY, L.podOffsetZ];
        const podPivot = markNamedPart(mountPivotAtLocal(`thruster_${side}_pivot`, packSwayPivot, podPos, {
            role: `thruster_pod_${side}`,
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: side === 'l' ? { x: [-30, 35], z: [-10, 42] } : { x: [-30, 35], z: [-42, 10] },
            defaultOpenRatio: openAmount
        }));

        // Solid mechanical gimbal pylon bridging chassis to pod pivot
        makeStrutBetween(
            `thruster_pylon_${side}`,
            [sgn * L.packW * 0.42, L.podOffsetY + 0.02 * S, L.packCenterZ],
            [sgn * (L.podOffsetX - 0.02 * S), L.podOffsetY, L.podOffsetZ],
            [0.028 * S, 0.024 * S],
            matMetal,
            { embed: 0.02 * S, radialSeg: 8, parent: packSwayPivot }
        );

        const podHost = makeOffsetGroup(podPivot, `thruster_${side}_offset`, {
            rot: [openAmount * 0.24, 0, sgn * (-0.12 - openAmount * 0.36)],
            pos: [0, 0, 0]
        });

        const gimbalKnuckle = makeMesh(`thruster_knuckle_${side}`, makeRoundedBox(0.068 * S, 0.072 * S, 0.072 * S, 0.018 * S, 2, 2.4), matMetal);
        gimbalKnuckle.position.set(-sgn * 0.045 * S, 0.02 * S, 0);
        podHost.add(gimbalKnuckle);

        const nacelle = markNamedPart(makeMesh(
            `thruster_nacelle_${side}`,
            makeRoundedBox(L.podW, L.podH, L.podD, 0.026 * S, { segments: 2, smoothness: 2.35, taper: 0.86, taperAnchor: 'top' }),
            matArmor
        ));
        nacelle.position.set(sgn * 0.02 * S, -0.02 * S, 0.015 * S);
        podHost.add(nacelle);

        const intakeCap = makeMesh(`thruster_intake_cap_${side}`, makeRoundedBox(L.podW * 0.82, 0.055 * S, L.podD * 0.82, 0.014 * S, 2, 2.4), matTrim);
        intakeCap.position.set(sgn * 0.02 * S, L.podH * 0.48, 0.015 * S);
        podHost.add(intakeCap);

        const cheekPlate = makeMesh(`thruster_cheek_${side}`, makeRoundedBox(0.026 * S, L.podH * 0.62, L.podD * 0.72, 0.008 * S, 2, 2.3), matFrame);
        cheekPlate.position.set(sgn * (0.02 * S + L.podW * 0.50), -0.02 * S, 0.015 * S);
        podHost.add(cheekPlate);

        const bellNozzle = makeMesh(`thruster_nozzle_${side}`, makeLatheProfile(nozzleProfile, 16), matMetal);
        bellNozzle.position.set(sgn * 0.02 * S, -L.podH * 0.50 + 0.015 * S, 0.015 * S);
        podHost.add(bellNozzle);

        const throatCore = makeMesh(`thruster_throat_${side}`, makeLatheProfile(throatProfile, 12), matEmissive, false);
        throatCore.position.set(sgn * 0.02 * S, -L.podH * 0.50 + 0.012 * S, 0.015 * S);
        podHost.add(throatCore);

        // Swept armored stabilizer fin on outer nacelle flank
        const finMesh = makeMesh(
            `stabilizer_fin_${side}`,
            makeBeveledExtrude(finShapePts, 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }),
            matTrim
        );
        finMesh.position.set(sgn * (0.02 * S + L.podW * 0.46), 0.02 * S, 0.025 * S);
        if (side === 'l') finMesh.rotation.y = Math.PI;
        podHost.add(finMesh);

        // Chunky rivets on outer nacelle
        for (const ry of [0.06 * S, -0.09 * S]) {
            const rivet = makeMesh(
                `thruster_rivet_${side}_${ry > 0 ? 'top' : 'bot'}`,
                new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.014 * S, 8),
                matBrass
            );
            rivet.rotation.z = Math.PI * 0.5;
            rivet.position.set(sgn * (0.02 * S + L.podW * 0.56), ry, 0.015 * S);
            podHost.add(rivet);
        }

        // Moving thruster VFX socket mounted on podHost (offset group)
        const fxIdx = side === 'l' ? 1 : 2;
        addSocket(`thruster_fx_${fxIdx}`, podHost, [sgn * 0.02 * S, -L.podH * 0.50 - L.nozzleH + 0.01 * S, 0.015 * S], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });

        addCollider({
            name: `col_thruster_${side}`,
            type: 'box',
            parentNode: podHost,
            center: [sgn * 0.02 * S, -0.06 * S, 0.015 * S],
            halfExtents: [L.podW * 0.60, (L.podH + L.nozzleH) * 0.52, L.podD * 0.58],
            layer: 'equipment'
        });
    }

    // 7. Optional Upper Auxiliary Vernier Boosters (thrusterCount === 4)
    if (thrusterCount === 4) {
        const auxProfile = [
            [0, 0],
            [L.rAuxRim * 0.72, 0],
            [L.rAuxRim, -L.auxH * 0.90],
            [L.rAuxRim * 0.88, -L.auxH],
            [0, -L.auxH * 0.76]
        ];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const auxGroup = makeGroup(`aux_vernier_${side}`);
            auxGroup.position.set(sgn * (L.packW * 0.42), L.packCenterY + L.packH * 0.44, L.packCenterZ + 0.055 * S);
            auxGroup.rotation.set(0.32, 0, sgn * -0.22);
            packSwayPivot.add(auxGroup);

            makeStrutBetween(
                `aux_strut_${side}`,
                [sgn * L.packW * 0.30, L.packCenterY + L.packH * 0.34, L.packCenterZ + 0.01 * S],
                [sgn * L.packW * 0.42, L.packCenterY + L.packH * 0.44, L.packCenterZ + 0.055 * S],
                [0.018 * S, 0.015 * S],
                matMetal,
                { embed: 0.016 * S, radialSeg: 8, parent: packSwayPivot }
            );

            const auxPod = makeMesh(`aux_pod_${side}`, makeRoundedBox(0.082 * S, 0.105 * S, 0.082 * S, 0.018 * S, 2, 2.4), matArmor);
            auxGroup.add(auxPod);

            const auxNozzle = makeMesh(`aux_nozzle_${side}`, makeLatheProfile(auxProfile, 14), matMetal);
            auxNozzle.position.set(0, -0.045 * S, 0);
            auxGroup.add(auxNozzle);

            const auxGlow = makeMesh(`aux_glow_${side}`, new THREE.CylinderGeometry(L.rAuxRim * 0.54, L.rAuxRim * 0.66, 0.025 * S, 10), matEmissive, false);
            auxGlow.position.set(0, -0.045 * S - L.auxH * 0.62, 0);
            auxGroup.add(auxGlow);

            const fxIdx = side === 'l' ? 3 : 4;
            addSocket(`thruster_fx_${fxIdx}`, auxGroup, [0, -0.045 * S - L.auxH, 0], [Math.PI * 0.5, 0, 0], {
                accepts: ['vfx_thruster']
            });
        }
    }

    // 8. Hero Asymmetry: Left (-X) Comms Antenna Mast & Right (+X) Pressurized Propellant Canister
    const antennaBase = makeMesh('asym_comms_base', makeRoundedBox(0.046 * S, 0.052 * S, 0.046 * S, 0.010 * S, 2, 2.4), matFrame);
    antennaBase.position.set(-L.packW * 0.38, L.packCenterY + L.packH * 0.52, L.packCenterZ - 0.035 * S);
    packSwayPivot.add(antennaBase);

    const antennaMast = makeMesh(
        'asym_comms_mast',
        makeTaperedTube([[0, 0, 0], [-0.02 * S, 0.24 * S, -0.015 * S]], [0.012 * S, 0.005 * S], 10, 8),
        matMetal
    );
    antennaMast.position.set(-L.packW * 0.38, L.packCenterY + L.packH * 0.53, L.packCenterZ - 0.035 * S);
    packSwayPivot.add(antennaMast);

    const antennaBeacon = makeMesh('asym_comms_beacon', makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matEmissive, false);
    antennaBeacon.position.set(-L.packW * 0.38 - 0.02 * S, L.packCenterY + L.packH * 0.53 + 0.245 * S, L.packCenterZ - 0.050 * S);
    packSwayPivot.add(antennaBeacon);

    const canisterProfile = [
        [0, -L.canisterH * 0.5],
        [L.rCanister * 0.78, -L.canisterH * 0.5],
        [L.rCanister, -L.canisterH * 0.36],
        [L.rCanister, L.canisterH * 0.36],
        [L.rCanister * 0.78, L.canisterH * 0.5],
        [0, L.canisterH * 0.5]
    ];
    const fuelCanister = markNamedPart(makeMesh('asym_fuel_canister', makeLatheProfile(canisterProfile, 16), matBrass));
    fuelCanister.position.set(L.packW * 0.34, L.packCenterY - L.packH * 0.22, L.packCenterZ + L.packD * 0.42);
    packSwayPivot.add(fuelCanister);

    const fuelStrap = makeMesh('asym_fuel_clamp', makeRoundedBox(L.rCanister * 2.25, 0.024 * S, L.rCanister * 2.25, 0.006 * S, 2, 2.4), matFrame);
    fuelStrap.position.set(L.packW * 0.34, L.packCenterY - L.packH * 0.22, L.packCenterZ + L.packD * 0.42);
    packSwayPivot.add(fuelStrap);

    const fuelHose = makeMesh(
        'asym_fuel_hose',
        makeTaperedTube([
            [L.packW * 0.34, L.packCenterY - L.packH * 0.22 + L.canisterH * 0.46, L.packCenterZ + L.packD * 0.42],
            [L.packW * 0.38, L.packCenterY - L.packH * 0.06, L.packCenterZ + L.packD * 0.48],
            [L.packW * 0.26, L.packCenterY + 0.01 * S, L.packCenterZ + L.packD * 0.32]
        ], [0.011 * S, 0.011 * S, 0.011 * S], 12, 8),
        matStrap
    );
    packSwayPivot.add(fuelHose);

    const gaugeCap = makeMesh('asym_pressure_gauge_bezel', new THREE.CylinderGeometry(0.028 * S, 0.030 * S, 0.016 * S, 16), matMetal);
    gaugeCap.position.set(L.packW * 0.34, L.packCenterY - L.packH * 0.22 + L.canisterH * 0.50 + 0.004 * S, L.packCenterZ + L.packD * 0.42);
    packSwayPivot.add(gaugeCap);

    mountSurfaceDecal('decal_pressure_gauge', gaugeCap, decalGauge, [0.048 * S, 0.048 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.004 * S,
        parent: packSwayPivot
    });

    // 9. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });

    addCollider({
        name: 'col_pack_main',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.packCenterY, L.packCenterZ],
        halfExtents: [L.packW * 0.54, L.packH * 0.54, L.packD * 0.58],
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