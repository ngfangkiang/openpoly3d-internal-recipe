// Asset: jetpack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack) | Rig: hinge_mechanism | Pivot: attach-point
// Twin-thruster sci-fi jetpack with torso-conformed straps, vectored nozzles, pop-up cooling vent & fold-out winglets.

export const meta = {
    id: 'jetpack',
    name: 'Aero Thruster Jetpack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.45,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'thruster_propulsion', 'vectored_nozzles'],
    sceneTags: ['jetpack', 'backpack', 'scifi', 'wearable', 'back_mount', 'thruster'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'cobalt_vanguard',
            options: ['cobalt_vanguard', 'crimson_rocket', 'titanium_stealth']
        },
        strapMode: {
            type: 'select',
            group: 'structure',
            default: 'worn',
            options: ['worn', 'tucked']
        },
        hasStabilizerFins: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        tankScale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.2,
            step: 0.05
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
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Cobalt Vanguard',
            values: {
                colorway: 'cobalt_vanguard',
                strapMode: 'worn',
                hasStabilizerFins: true,
                tankScale: 1.0,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Stealth Pack',
            values: {
                colorway: 'titanium_stealth',
                strapMode: 'tucked',
                hasStabilizerFins: false,
                tankScale: 0.85,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy Crimson Booster',
            values: {
                colorway: 'crimson_rocket',
                strapMode: 'worn',
                hasStabilizerFins: true,
                tankScale: 1.2,
                openAmount: 0.6,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Afterburner',
            values: {
                colorway: 'cobalt_vanguard',
                strapMode: 'worn',
                hasStabilizerFins: true,
                tankScale: 1.05,
                openAmount: 0.8,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Tucked Aero Glider',
            values: {
                colorway: 'crimson_rocket',
                strapMode: 'tucked',
                hasStabilizerFins: true,
                tankScale: 1.1,
                openAmount: 0.4,
                nightMode: false,
                scale: 0.95
            }
        }
    },
    relatedAssets: ['scifi_eva_helmet', 'tactical_hud_visor', 'plasma_booster_vfx', 'cyber_utility_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_vanguard', 'crimson_rocket', 'titanium_stealth'], 'cobalt_vanguard');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const hasStabilizerFins = options.hasStabilizerFins !== undefined ? Boolean(options.hasStabilizerFins) : true;
    const tankScale = clamp(options.tankScale, 0.85, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, strapMode, hasStabilizerFins, tankScale, openAmount, nightMode, scale: S });

    const PALETTES = {
        cobalt_vanguard: {
            armor: '#2F6FD6',
            trim: '#3A414A',
            metal: '#B8C4D0',
            accent: '#D4A24C',
            pad: '#4A3828',
            core: '#00E5FF'
        },
        crimson_rocket: {
            armor: '#C93B4B',
            trim: '#323842',
            metal: '#D4A24C',
            accent: '#FFF6E5',
            pad: '#5A3A22',
            core: '#FF9E2C'
        },
        titanium_stealth: {
            armor: '#687382',
            trim: '#2E333B',
            metal: '#B8C4D0',
            accent: '#D4A24C',
            pad: '#3B3F47',
            core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_vanguard;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance: 1.0,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        mountZ: Math.max(0.018 * S, (clr.mountZ || 0.018) * S),
        backplateW: 0.28 * S,
        backplateH: 0.34 * S,
        backplateD: 0.036 * S,
        packAnchorY: 0.04 * S,
        chassisW: 0.21 * S,
        chassisH: 0.34 * S,
        chassisD: 0.13 * S,
        chassisZ: 0.095 * S,
        rTank: 0.072 * S * tankScale,
        tankH: 0.42 * S * tankScale,
        tankX: 0.145 * S + 0.018 * S * (tankScale - 1.0),
        tankY: 0.01 * S,
        tankZ: 0.125 * S,
        rNozzleTop: 0.042 * S * tankScale,
        rNozzleThroat: 0.030 * S * tankScale,
        rNozzleBot: 0.062 * S * tankScale,
        nozzleLen: 0.115 * S * tankScale,
        nozzlePivotY: 0.01 * S - 0.21 * S * tankScale + 0.016 * S,
        rCore: 0.046 * S,
        coreY: 0.02 * S,
        coreZ: 0.165 * S,
        topVentY: 0.165 * S,
        topVentZ: 0.105 * S,
        ventSlideMax: 0.072 * S,
        finPivotY: 0.055 * S,
        finSpan: 0.24 * S * tankScale,
        finChord: 0.14 * S,
        strapX: Math.min(0.115 * S, (clr.torsoHalfW || 0.14) * 0.72 * S),
        strapTopY: 0.14 * S,
        strapBotY: -0.11 * S,
        rGauge: 0.032 * S,
        rHose: 0.013 * S
    });

    const matArmor = makeMat('mat_pack_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.36,
        metalness: 0.14,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_pack_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.72,
        metalness: 0.08,
        microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_pack_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_pack_accent', 'metal_hardware', {
        color: pal.accent,
        roughness: 0.28,
        metalness: 0.52,
        hdrMetalness: 0.86
    });
    const matPad = makeMat('mat_pack_pad', 'cloth_accent', {
        color: pal.pad,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matGlass = makeMat('mat_pack_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        depthWrite: false
    });
    const matCore = makeMat('mat_pack_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.30,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_pack_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242A32';
        ctx.beginPath();
        ctx.roundRect(14, 24, w - 28, h - 48, 22);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.stroke();

        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.moveTo(42, 76);
        ctx.lineTo(w * 0.5, 48);
        ctx.lineTo(w - 42, 76);
        ctx.lineTo(w - 42, 102);
        ctx.lineTo(w * 0.5, 74);
        ctx.lineTo(42, 102);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('JP-09', w * 0.5, h * 0.62, w - 64);

        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('AERO THRUST', w * 0.5, h * 0.81, w - 64);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.08 });

    const matGaugeDecal = makeCanvasDecal('mat_pack_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.lineWidth = 14;
        ctx.strokeStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 0.75, Math.PI * 1.45);
        ctx.stroke();

        ctx.strokeStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 1.45, Math.PI * 1.85);
        ctx.stroke();

        ctx.strokeStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 1.85, Math.PI * 2.25);
        ctx.stroke();

        ctx.strokeStyle = '#2E333B';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.56, cy - r * 0.36);
        ctx.stroke();

        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#2E333B';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.55, r * 1.1);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_vanguard;
        if (matByName.mat_pack_armor) matByName.mat_pack_armor.color.set(p.armor);
        if (matByName.mat_pack_trim) matByName.mat_pack_trim.color.set(p.trim);
        if (matByName.mat_pack_metal) matByName.mat_pack_metal.color.set(p.metal);
        if (matByName.mat_pack_accent) matByName.mat_pack_accent.color.set(p.accent);
        if (matByName.mat_pack_pad) matByName.mat_pack_pad.color.set(p.pad);
        if (matByName.mat_pack_core) {
            matByName.mat_pack_core.color.set(p.core);
            setDayEmissive(matByName.mat_pack_core, p.core, 0.30);
            setNightEmissive(matByName.mat_pack_core, p.core, 1.45);
        }
    });

    // ---- 1. Backplate Harness Frame & Conformed Straps (animGroup) ----
    const backplate = markNamedPart(makeMesh(
        'harness_backplate',
        makeRoundedBox(L.backplateW, L.backplateH, L.backplateD, 0.012 * S, 2, 2.4, 1.06),
        matTrim
    ));
    backplate.position.set(0, L.packAnchorY - 0.02 * S, L.mountZ + L.backplateD * 0.5);
    animGroup.add(backplate);

    const spinePad = makeMesh(
        'harness_spine_pad',
        makeRoundedBox(L.backplateW * 0.78, L.backplateH * 0.82, 0.020 * S, 0.008 * S, 2, 2.5),
        matPad
    );
    spinePad.position.set(0, L.packAnchorY - 0.02 * S, L.mountZ - 0.002 * S);
    animGroup.add(spinePad);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const side = idx === 0 ? 'l' : 'r';
        const topClasp = makeMesh(
            `strap_clasp_top_${side}`,
            makeRoundedBox(0.044 * S, 0.036 * S, 0.030 * S, 0.008 * S, 2, 2.3),
            matMetal
        );
        topClasp.position.set(sgn * L.strapX, L.strapTopY, L.mountZ + 0.014 * S);
        const botClasp = makeMesh(
            `strap_clasp_bot_${side}`,
            makeRoundedBox(0.044 * S, 0.036 * S, 0.030 * S, 0.008 * S, 2, 2.3),
            matMetal
        );
        botClasp.position.set(sgn * L.strapX, L.strapBotY, L.mountZ + 0.014 * S);
        animGroup.add(topClasp, botClasp);

        if (strapMode === 'worn') {
            const startAnchor = [sgn * L.strapX, L.strapTopY, L.mountZ + 0.010 * S];
            const endAnchor = [sgn * L.strapX, L.strapBotY, L.mountZ + 0.010 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.038 * S,
                strapThick: 0.012 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            const strapMesh = markNamedPart(makeMesh(`harness_strap_${side}`, strapGeo, matPad));
            animGroup.add(strapMesh);
        }
    }

    // ---- 2. Main Articulated Jetpack Body (pack_sway_pivot) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.packAnchorY, L.mountZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const chassis = markNamedPart(makeMesh(
        'jetpack_core_chassis',
        makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.022 * S, 2, 2.4, 1.08),
        matArmor
    ));
    chassis.position.set(0, -0.02 * S, L.chassisZ);
    packSwayPivot.add(chassis);

    const chassisLowerSkirt = makeMesh(
        'jetpack_lower_skirt',
        makeRoundedBox(L.chassisW * 0.86, 0.085 * S, L.chassisD * 0.88, 0.016 * S, 2, 2.4, 0.86),
        matTrim
    );
    chassisLowerSkirt.position.set(0, -L.chassisH * 0.52, L.chassisZ - 0.004 * S);
    packSwayPivot.add(chassisLowerSkirt);

    const chassisBridgeL = makeStrutBetween(
        'chassis_mount_bridge_l',
        [-0.07 * S, -0.02 * S, 0.006 * S],
        [-0.07 * S, -0.02 * S, L.chassisZ - 0.02 * S],
        [0.024 * S, 0.024 * S],
        matTrim,
        { embed: 0.016 * S, radialSeg: 8, parent: packSwayPivot }
    );
    const chassisBridgeR = makeStrutBetween(
        'chassis_mount_bridge_r',
        [0.07 * S, -0.02 * S, 0.006 * S],
        [0.07 * S, -0.02 * S, L.chassisZ - 0.02 * S],
        [0.024 * S, 0.024 * S],
        matTrim,
        { embed: 0.016 * S, radialSeg: 8, parent: packSwayPivot }
    );
    void chassisBridgeL;
    void chassisBridgeR;

    mountSurfaceDecal('jetpack_badge_decal', chassis, matBadgeDecal, [0.105 * S, 0.082 * S], {
        face: '+z',
        offsetUV: [0, -0.105 * S],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: packSwayPivot
    });

    // ---- 3. Central Reactor Core (core_pivot) ----
    const coreRingGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rCore * 1.38, -0.018 * S],
        [L.rCore * 1.46, -0.004 * S],
        [L.rCore * 1.42, 0.016 * S],
        [L.rCore * 1.10, 0.020 * S],
        [L.rCore * 1.02, 0.004 * S],
        [0, 0.004 * S]
    ], lodSeg(18, 12));
    const coreBezel = makeMesh('reactor_bezel_ring', coreRingGeo, matMetal);
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(0, L.coreY, L.coreZ - 0.008 * S);
    packSwayPivot.add(coreBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, L.coreY, L.coreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreGem = makeMesh('reactor_plasma_core', makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.72, 0)), matCore, false);
    coreGem.scale.set(1.0, 1.0, 0.58);
    corePivot.add(coreGem);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const vane = makeMesh(`reactor_vane_${i + 1}`, makeRoundedBox(0.014 * S, L.rCore * 0.76, 0.014 * S, 0.004 * S, 1, 2.2), matAccent);
        vane.position.set(Math.cos(ang) * L.rCore * 0.92, Math.sin(ang) * L.rCore * 0.92, 0.002 * S);
        vane.rotation.z = ang + Math.PI * 0.5;
        corePivot.add(vane);
    }

    const coreLensGeo = makeLatheProfile([
        [0, 0],
        [L.rCore * 1.06, 0],
        [L.rCore * 0.96, 0.014 * S],
        [L.rCore * 0.58, 0.024 * S],
        [0, 0.028 * S]
    ], lodSeg(16, 10));
    const coreLens = makeMesh('reactor_glass_dome', coreLensGeo, matGlass, false);
    coreLens.rotation.x = Math.PI * 0.5;
    coreLens.position.set(0, L.coreY, L.coreZ + 0.008 * S);
    packSwayPivot.add(coreLens);

    // ---- 4. Pop-Up Dorsal Cooling Vent / Booster Manifold (pouch_slide_pivot) ----
    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, L.topVentY, L.topVentZ], {
        role: 'cooling_vent_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.ventSlideMax] },
        defaultOpenRatio: openAmount
    }));
    const pouchSlideOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', {
        rot: [0, 0, 0],
        pos: [0, openAmount * L.ventSlideMax, 0]
    });

    const ventCap = makeMesh(
        'vent_manifold_cap',
        makeRoundedBox(0.155 * S, 0.044 * S, 0.105 * S, 0.014 * S, 2, 2.4, 0.92),
        matTrim
    );
    ventCap.position.set(0, 0.018 * S, 0);
    pouchSlideOffset.add(ventCap);

    const ventColumn = makeMesh(
        'vent_radiator_core',
        makeRoundedBox(0.112 * S, 0.088 * S, 0.076 * S, 0.010 * S, 2, 2.3),
        matMetal
    );
    ventColumn.position.set(0, -0.040 * S, 0);
    pouchSlideOffset.add(ventColumn);

    for (let f = 0; f < 3; f++) {
        const finY = -0.018 * S - f * 0.022 * S;
        const heatFin = makeMesh(
            `vent_heat_fin_${f + 1}`,
            makeRoundedBox(0.132 * S, 0.009 * S, 0.088 * S, 0.003 * S, 1, 2.2),
            matAccent
        );
        heatFin.position.set(0, finY, 0);
        pouchSlideOffset.add(heatFin);
    }

    const ventGlowBar = makeMesh(
        'vent_status_strip',
        makeRoundedBox(0.086 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.2),
        matCore,
        false
    );
    ventGlowBar.position.set(0, 0.020 * S, 0.050 * S);
    pouchSlideOffset.add(ventGlowBar);

    // ---- 5. Twin Fuel Tanks, Clamp Rings, Fuel Hoses, Vectored Nozzles & Optional Winglets ----
    const halfTankH = L.tankH * 0.5;
    const tankGeo = makeLatheProfile([
        [0, -halfTankH],
        [L.rTank * 0.62, -halfTankH],
        [L.rTank * 0.92, -halfTankH + 0.032 * S * tankScale],
        [L.rTank * 0.98, -halfTankH * 0.52],
        [L.rTank * 1.00, 0],
        [L.rTank * 0.98, halfTankH * 0.52],
        [L.rTank * 0.88, halfTankH - 0.055 * S * tankScale],
        [L.rTank * 0.58, halfTankH - 0.018 * S * tankScale],
        [L.rTank * 0.24, halfTankH],
        [0, halfTankH]
    ], lodSeg(22, 14));

    const clampBandGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rTank * 1.08, -0.018 * S],
        [L.rTank * 1.11, -0.008 * S],
        [L.rTank * 1.11, 0.008 * S],
        [L.rTank * 1.08, 0.018 * S],
        [0, 0.018 * S]
    ], lodSeg(20, 12));

    const nozzleBellGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzleTop, 0],
        [L.rNozzleThroat, -L.nozzleLen * 0.24],
        [L.rNozzleBot * 0.86, -L.nozzleLen * 0.68],
        [L.rNozzleBot, -L.nozzleLen],
        [L.rNozzleBot * 0.82, -L.nozzleLen],
        [L.rNozzleThroat * 0.78, -L.nozzleLen * 0.26],
        [0, -L.nozzleLen * 0.22]
    ], lodSeg(20, 12));

    const nozzleThroatGeo = makeLatheProfile([
        [0, -L.nozzleLen * 0.20],
        [L.rNozzleThroat * 0.72, -L.nozzleLen * 0.24],
        [L.rNozzleBot * 0.66, -L.nozzleLen * 0.78],
        [0, -L.nozzleLen * 0.62]
    ], lodSeg(14, 10));

    const finPoints = [
        [0.0, 0.055 * S],
        [L.finSpan, -0.018 * S],
        [L.finSpan * 0.94, -0.072 * S],
        [0.0, -0.085 * S]
    ];

    for (const [idx, sgn] of [-1, 1].entries()) {
        const side = idx === 0 ? 'l' : 'r';
        const tx = sgn * L.tankX;

        const tankMesh = markNamedPart(makeMesh(`fuel_tank_${side}`, tankGeo, matArmor));
        tankMesh.position.set(tx, L.tankY, L.tankZ);
        packSwayPivot.add(tankMesh);

        const noseCap = makeMesh(
            `tank_nose_cap_${side}`,
            makeLatheProfile([
                [0, 0],
                [L.rTank * 0.56, 0],
                [L.rTank * 0.44, 0.024 * S],
                [L.rTank * 0.18, 0.040 * S],
                [0, 0.044 * S]
            ], lodSeg(16, 10)),
            matAccent
        );
        noseCap.position.set(tx, L.tankY + halfTankH - 0.022 * S * tankScale, L.tankZ);
        packSwayPivot.add(noseCap);

        const bandTop = makeMesh(`tank_clamp_top_${side}`, clampBandGeo, matMetal);
        bandTop.position.set(tx, L.tankY + halfTankH * 0.44, L.tankZ);
        const bandBot = makeMesh(`tank_clamp_bot_${side}`, clampBandGeo, matMetal);
        bandBot.position.set(tx, L.tankY - halfTankH * 0.44, L.tankZ);
        packSwayPivot.add(bandTop, bandBot);

        // Structural cross-struts bridging each tank firmly into the central chassis
        makeStrutBetween(
            `tank_brace_top_${side}`,
            [sgn * (L.chassisW * 0.42), L.tankY + halfTankH * 0.44, L.chassisZ + 0.01 * S],
            [tx, L.tankY + halfTankH * 0.44, L.tankZ],
            [0.020 * S, 0.020 * S],
            matTrim,
            { embed: 0.018 * S, radialSeg: 8, parent: packSwayPivot }
        );
        makeStrutBetween(
            `tank_brace_bot_${side}`,
            [sgn * (L.chassisW * 0.42), L.tankY - halfTankH * 0.44, L.chassisZ + 0.01 * S],
            [tx, L.tankY - halfTankH * 0.44, L.tankZ],
            [0.020 * S, 0.020 * S],
            matTrim,
            { embed: 0.018 * S, radialSeg: 8, parent: packSwayPivot }
        );

        // Curved braided fuel hose from central upper manifold to tank top shoulder
        const hoseGeo = makeTaperedTube([
            [sgn * 0.068 * S, L.topVentY - 0.012 * S, L.topVentZ + 0.010 * S],
            [sgn * (L.tankX * 0.68), L.topVentY + 0.042 * S, L.tankZ - 0.008 * S],
            [tx - sgn * 0.016 * S, L.tankY + halfTankH - 0.028 * S * tankScale, L.tankZ]
        ], [L.rHose, L.rHose * 0.95, L.rHose], 12, 8);
        packSwayPivot.add(makeMesh(`fuel_hose_${side}`, hoseGeo, matTrim));

        // Vectored Thruster Nozzle Pivot
        const nozzlePivot = markNamedPart(mountPivotAtLocal(`nozzle_${side}_pivot`, packSwayPivot, [tx, L.nozzlePivotY, L.tankZ], {
            role: 'thruster_nozzle',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-28, 18], z: [-15, 15] }
        }));
        const nozzleOffset = makeOffsetGroup(nozzlePivot, `nozzle_${side}_offset`, {
            rot: [-openAmount * 0.34, 0, 0],
            pos: [0, 0, 0]
        });

        const gimbalCollar = makeMesh(
            `nozzle_gimbal_collar_${side}`,
            makeRoundedBox(L.rNozzleTop * 2.15, 0.032 * S, L.rNozzleTop * 2.15, 0.008 * S, 2, 2.3),
            matTrim
        );
        gimbalCollar.position.set(0, -0.008 * S, 0);
        const nozzleBell = makeMesh(`thruster_bell_${side}`, nozzleBellGeo, matMetal);
        const nozzleCore = makeMesh(`thruster_glow_throat_${side}`, nozzleThroatGeo, matCore, false);
        const nozzleLipRing = makeMesh(
            `nozzle_lip_ring_${side}`,
            makeLatheProfile([
                [L.rNozzleBot * 0.90, -L.nozzleLen + 0.018 * S],
                [L.rNozzleBot * 1.07, -L.nozzleLen + 0.018 * S],
                [L.rNozzleBot * 1.07, -L.nozzleLen + 0.002 * S],
                [L.rNozzleBot * 0.90, -L.nozzleLen + 0.002 * S]
            ], lodSeg(18, 12)),
            matAccent
        );
        nozzleOffset.add(gimbalCollar, nozzleBell, nozzleCore, nozzleLipRing);

        addSocket(`thruster_fx_${side}`, nozzleOffset, [0, -L.nozzleLen - 0.006 * S, 0], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });

        // Optional Fold-Out Stabilizer Winglets (mirrored L = -X, R = +X)
        if (hasStabilizerFins) {
            const wingletPivot = markNamedPart(mountPivotAtLocal(
                `winglet_${side}_pivot`,
                packSwayPivot,
                [tx + sgn * (L.rTank * 0.86), L.finPivotY, L.tankZ],
                {
                    role: 'stabilizer_fin',
                    kind: 'rigid_pivot',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-55, 10] } : { z: [-10, 55] }
                }
            ));
            const foldAngleZ = sgn * (0.42 * (1.0 - openAmount));
            const wingletOffset = makeOffsetGroup(wingletPivot, `winglet_${side}_offset`, {
                rot: [0, 0, foldAngleZ],
                pos: [0, 0, 0]
            });

            const knuckle = makeMesh(
                `winglet_hinge_${side}`,
                makeRoundedBox(0.036 * S, 0.072 * S, 0.044 * S, 0.010 * S, 2, 2.3),
                matMetal
            );
            const mirroredPts = finPoints.map(([px, py]) => [sgn * px, py]);
            const finGeo = makeBeveledExtrude(
                side === 'l' ? [...mirroredPts].reverse() : mirroredPts,
                0.018 * S,
                0.005 * S,
                { axis: 'z', bevelSegments: 2, cornerRadius: 0.008 * S }
            );
            const finBlade = makeMesh(`winglet_blade_${side}`, finGeo, matArmor);
            finBlade.position.set(sgn * 0.008 * S, 0, 0);

            const finStripe = makeMesh(
                `winglet_stripe_${side}`,
                makeRoundedBox(L.finSpan * 0.56, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.2),
                matAccent
            );
            finStripe.position.set(sgn * (L.finSpan * 0.48), -0.028 * S, 0);
            finStripe.rotation.z = -sgn * 0.24;

            const finStrobe = makeMesh(
                `winglet_strobe_${side}`,
                makeRoundedBox(0.024 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.2),
                matCore,
                false
            );
            finStrobe.position.set(sgn * (L.finSpan * 0.96), -0.044 * S, 0);

            wingletOffset.add(knuckle, finBlade, finStripe, finStrobe);
        }
    }

    // ---- 6. Hero Asymmetric Accents (Left Comms Antenna + Right Pressure Gauge & Pull Handle) ----
    // Left (-X): Telescoping Comms Antenna on upper-left tank shoulder
    const antBase = makeMesh(
        'comms_antenna_base',
        makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.018 * S, 0.032 * S],
            [0.012 * S, 0.044 * S],
            [0, 0.044 * S]
        ], 12),
        matMetal
    );
    antBase.position.set(-L.tankX - 0.022 * S, L.tankY + halfTankH - 0.038 * S * tankScale, L.tankZ - 0.016 * S);
    antBase.rotation.z = 0.14;
    packSwayPivot.add(antBase);

    const antWhip = makeMesh(
        'comms_antenna_whip',
        makeTaperedTube([[0, 0.038 * S, 0], [-0.024 * S, 0.22 * S, -0.012 * S]], [0.008 * S, 0.003 * S], 8, 6),
        matTrim
    );
    antBase.add(antWhip);

    const antBeacon = makeMesh(
        'comms_antenna_beacon',
        makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)),
        matCore,
        false
    );
    antBeacon.position.set(-0.024 * S, 0.226 * S, -0.012 * S);
    antBase.add(antBeacon);

    // Right (+X): Analog Pressure Gauge with circular decal + glass cover
    const gaugeBody = makeMesh(
        'fuel_gauge_housing',
        makeLatheProfile([
            [0, -0.016 * S],
            [L.rGauge, -0.016 * S],
            [L.rGauge * 1.06, 0.006 * S],
            [L.rGauge * 0.96, 0.014 * S],
            [0, 0.014 * S]
        ], 16),
        matAccent
    );
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(L.tankX + L.rTank * 0.34, L.tankY + halfTankH * 0.22, L.tankZ + L.rTank * 0.88);
    packSwayPivot.add(gaugeBody);

    mountSurfaceDecal('fuel_gauge_dial_decal', gaugeBody, matGaugeDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.003,
        parent: gaugeBody
    });

    const gaugeGlass = makeMesh(
        'fuel_gauge_glass',
        makeLatheProfile([
            [0, 0.015 * S],
            [L.rGauge * 0.88, 0.015 * S],
            [L.rGauge * 0.65, 0.022 * S],
            [0, 0.024 * S]
        ], 14),
        matGlass,
        false
    );
    gaugeBody.add(gaugeGlass);

    // Right (+X): Auxiliary Emergency Ripcord / Booster Handle under right tank
    const handleBar = makeMesh(
        'aux_pull_handle',
        makeTaperedTube([
            [L.tankX + L.rTank * 0.55, L.tankY - halfTankH * 0.14, L.tankZ + 0.015 * S],
            [L.tankX + L.rTank * 1.18, L.tankY - halfTankH * 0.18, L.tankZ + 0.015 * S],
            [L.tankX + L.rTank * 1.18, L.tankY - halfTankH * 0.38, L.tankZ + 0.015 * S],
            [L.tankX + L.rTank * 0.55, L.tankY - halfTankH * 0.34, L.tankZ + 0.015 * S]
        ], [0.009 * S, 0.010 * S, 0.010 * S, 0.009 * S], 12, 8),
        matAccent
    );
    packSwayPivot.add(handleBar);

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });

    addCollider({
        name: 'col_pack_core',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, -0.02 * S, L.chassisZ],
        halfExtents: [L.chassisW * 0.55, L.chassisH * 0.52, L.chassisD * 0.58],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_tank_l',
        type: 'capsule',
        parentNode: packSwayPivot,
        center: [-L.tankX, L.tankY - 0.02 * S, L.tankZ],
        radius: L.rTank * 1.05,
        height: L.tankH + L.nozzleLen * 0.8,
        axis: 'y',
        layer: 'equipment'
    });
    addCollider({
        name: 'col_tank_r',
        type: 'capsule',
        parentNode: packSwayPivot,
        center: [L.tankX, L.tankY - 0.02 * S, L.tankZ],
        radius: L.rTank * 1.05,
        height: L.tankH + L.nozzleLen * 0.8,
        axis: 'y',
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