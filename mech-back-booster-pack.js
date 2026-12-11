// Asset: mech_back_booster_pack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Features: Conformed harness straps, sway pivot, prismatic coolant core, gimbal thrusters & deployable aero-fins.

export const meta = {
    id: 'mech_back_booster_pack',
    name: 'Mech Back Booster Pack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'thruster_boost', 'deployable_fins'],
    sceneTags: ['mech', 'scifi', 'booster', 'jetpack', 'backpack', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'valkyrie_white', options: ['valkyrie_white', 'hazard_industrial', 'stealth_onyx'] },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        boosterWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        deployAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasAeroFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Valkyrie', values: { colorway: 'valkyrie_white', strapMode: 'tucked', boosterWidth: 1.0, deployAmount: 0.0, hasAeroFins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Recon', values: { colorway: 'stealth_onyx', strapMode: 'tucked', boosterWidth: 0.85, deployAmount: 0.0, hasAeroFins: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Overdrive', values: { colorway: 'hazard_industrial', strapMode: 'worn', boosterWidth: 1.25, deployAmount: 1.0, hasAeroFins: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Afterburner', values: { colorway: 'stealth_onyx', strapMode: 'worn', boosterWidth: 1.05, deployAmount: 0.75, hasAeroFins: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Light Harness Thruster', values: { colorway: 'valkyrie_white', strapMode: 'worn', boosterWidth: 0.9, deployAmount: 0.5, hasAeroFins: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['cyber_trooper_helmet', 'mecha_beam_rifle', 'orbital_energy_wings', 'tactical_mech_walker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['valkyrie_white', 'hazard_industrial', 'stealth_onyx'], 'valkyrie_white');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const boosterWidth = clamp(options.boosterWidth, 0.85, 1.25, 1.0);
    const deployAmount = clamp(options.deployAmount, 0.0, 1.0, 0.0);
    const hasAeroFins = options.hasAeroFins !== undefined ? Boolean(options.hasAeroFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, boosterWidth, deployAmount, hasAeroFins, nightMode, scale: S });

    const PALETTES = {
        valkyrie_white: { primary: '#E8EDF2', trim: '#3B4450', steel: '#B8C4D0', brass: '#D4A24C', strap: '#2E343D', core: '#00E5FF', stripe: '#2F6FD6' },
        hazard_industrial: { primary: '#E09A2B', trim: '#3A4048', steel: '#AEB9C4', brass: '#D9A84E', strap: '#2B2E33', core: '#FF9E2C', stripe: '#C93B4B' },
        stealth_onyx: { primary: '#353C47', trim: '#232830', steel: '#8E9AA8', brass: '#C79342', strap: '#1E2228', core: '#FF3B6B', stripe: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.valkyrie_white;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const mountZ = Math.max(0.022 * S, (clr.mountZ || clr.backClearZ || 0.022) * S);
    const coreW = 0.28 * S * boosterWidth;
    const coreH = 0.36 * S;
    const coreD = 0.145 * S;
    const swayPivotY = 0.10 * S;
    const swayPivotZ = mountZ + 0.020 * S;
    const chassisCenterY = -0.10 * S;
    const chassisCenterZ = coreD * 0.5 + 0.012 * S;
    const thrusterX = coreW * 0.5 + 0.088 * S;
    const thrusterY = chassisCenterY - 0.025 * S;
    const thrusterZ = chassisCenterZ + 0.016 * S;
    const nozzleExitDrop = 0.215 * S;
    const finPivotX = coreW * 0.44;
    const finPivotY = chassisCenterY + coreH * 0.40;
    const finPivotZ = chassisCenterZ + 0.018 * S;

    const L = strictLayout({
        S,
        mountZ,
        coreW,
        coreH,
        coreD,
        swayPivotY,
        swayPivotZ,
        chassisCenterY,
        chassisCenterZ,
        thrusterX,
        thrusterY,
        thrusterZ,
        nozzleExitDrop,
        finPivotX,
        finPivotY,
        finPivotZ,
        strapAnchorX: Math.min(coreW * 0.36, 0.125 * S),
        strapUpperY: 0.12 * S,
        strapLowerY: -0.135 * S,
        rNozzleTop: 0.056 * S,
        rNozzleBell: 0.072 * S,
        rTank: 0.036 * S,
        rCore: 0.034 * S,
        rRivet: 0.0065 * S
    });

    const matPrimary = makeMat('mat_armor_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.10, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_armor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.18, microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_metal_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_metal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matStrap = makeMat('mat_strap_webbing', 'cloth_accent', {
        color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_sensor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matCore = makeMat('mat_emissive_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_decal_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(14, 18, w - 28, 22);
        ctx.fillStyle = '#1E242C';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(26 + i * 76, 18);
            ctx.lineTo(54 + i * 76, 18);
            ctx.lineTo(38 + i * 76, 40);
            ctx.lineTo(10 + i * 76, 40);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 52, w - 36, h - 70);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-IV BOOST', w * 0.5, h * 0.48, w - 64);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 30px monospace';
        ctx.fillText('THRUST UNIT // 07', w * 0.5, h * 0.74, w - 64);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08, transparent: true });

    const matGaugeDecal = makeCanvasDecal('mat_decal_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#192028';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 0.75, Math.PI * 1.85);
        ctx.stroke();
        ctx.strokeStyle = '#FF3B6B';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 1.85, Math.PI * 2.25);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.10, emissive: '#00E5FF', dayEmissiveIntensity: 0.12, nightEmissiveIntensity: 0.65 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.valkyrie_white;
        if (matByName.mat_armor_primary) matByName.mat_armor_primary.color.set(p.primary);
        if (matByName.mat_armor_trim) matByName.mat_armor_trim.color.set(p.trim);
        if (matByName.mat_metal_steel) matByName.mat_metal_steel.color.set(p.steel);
        if (matByName.mat_metal_brass) matByName.mat_metal_brass.color.set(p.brass);
        if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.strap);
        if (matByName.mat_emissive_core) {
            matByName.mat_emissive_core.color.set(p.core);
            setDayEmissive(matByName.mat_emissive_core, p.core, 0.35);
            setNightEmissive(matByName.mat_emissive_core, p.core, 1.5);
        }
    });

    // ---- 1. Back-Mount Docking Cradle & Harness Straps (Stationary on animGroup) ----
    const mountPlate = markNamedPart(makeMesh(
        'back_mount_cradle',
        makeRoundedBox(L.coreW * 0.84, L.coreH * 0.82, 0.032 * S, 0.010 * S, 2, 2.4),
        matTrim
    ));
    mountPlate.position.set(0, 0, L.mountZ);
    animGroup.add(mountPlate);

    for (const yOff of [-0.075 * S, 0.065 * S]) {
        const pad = makeMesh(
            yOff > 0 ? 'back_cushion_upper' : 'back_cushion_lower',
            makeRoundedBox(L.coreW * 0.66, 0.088 * S, 0.018 * S, 0.008 * S, 2, 2.5),
            matStrap
        );
        pad.position.set(0, yOff, L.mountZ - 0.014 * S);
        animGroup.add(pad);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const rail = makeMesh(
            `docking_rail_${tag}`,
            makeRoundedBox(0.026 * S, L.coreH * 0.68, 0.026 * S, 0.007 * S, 2, 2.3),
            matSteel
        );
        rail.position.set(sgn * L.strapAnchorX, 0, L.mountZ + 0.008 * S);
        animGroup.add(rail);

        for (const [k, yAnc] of [['top', L.strapUpperY], ['bot', L.strapLowerY]]) {
            const clasp = makeMesh(
                `harness_clasp_${k}_${tag}`,
                makeRoundedBox(0.044 * S, 0.030 * S, 0.024 * S, 0.006 * S, 2, 2.3),
                matBrass
            );
            clasp.position.set(sgn * L.strapAnchorX, yAnc, L.mountZ + 0.004 * S);
            animGroup.add(clasp);
        }

        if (strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(
                clr,
                [sgn * L.strapAnchorX, L.strapUpperY, L.mountZ],
                [sgn * L.strapAnchorX, L.strapLowerY, L.mountZ],
                { mode: 'over_shoulder', strapWidth: 0.040 * S, strapThick: 0.012 * S, inBackMountSpace: true }
            );
            animGroup.add(markNamedPart(makeMesh(`harness_strap_${tag}`, strapGeo, matStrap)));
        } else {
            const latch = makeMesh(
                `docking_hook_tucked_${tag}`,
                makeRoundedBox(0.032 * S, 0.056 * S, 0.022 * S, 0.006 * S, 2, 2.4),
                matSteel
            );
            latch.position.set(sgn * (L.strapAnchorX - 0.028 * S), L.strapUpperY - 0.018 * S, L.mountZ - 0.006 * S);
            animGroup.add(latch);
        }
    }

    if (strapMode === 'worn') {
        const crossGeo = makeTorsoConformedStrap(
            clr,
            [-L.strapAnchorX, L.strapUpperY - 0.05 * S, L.mountZ],
            [L.strapAnchorX, L.strapLowerY + 0.04 * S, L.mountZ],
            { mode: 'cross_chest', strapWidth: 0.030 * S, strapThick: 0.010 * S, inBackMountSpace: true }
        );
        animGroup.add(makeMesh('harness_cross_chest_strap', crossGeo, matStrap));
    }

    // ---- 2. Main Booster Chassis (Under pack_sway_pivot) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.swayPivotZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const mainHull = markNamedPart(makeMesh(
        'booster_main_hull',
        makeRoundedBox(L.coreW, L.coreH, L.coreD, 0.024 * S, { segments: 2, smoothness: 2.45, taper: 1.08 }),
        matPrimary
    ));
    mainHull.position.set(0, L.chassisCenterY, L.chassisCenterZ);
    packSwayPivot.add(mainHull);

    const upperCarapace = makeMesh(
        'booster_upper_carapace',
        makeRoundedBox(L.coreW * 0.92, L.coreH * 0.34, L.coreD * 0.72, 0.018 * S, { segments: 2, smoothness: 2.35, taper: 0.92 }),
        matPrimary
    );
    upperCarapace.position.set(0, L.chassisCenterY + L.coreH * 0.30, L.chassisCenterZ + L.coreD * 0.24);
    packSwayPivot.add(upperCarapace);

    const lowerSkirt = makeMesh(
        'booster_lower_skirt',
        makeRoundedBox(L.coreW * 0.86, L.coreH * 0.22, L.coreD * 0.82, 0.014 * S, { segments: 2, smoothness: 2.3, taper: 1.12 }),
        matTrim
    );
    lowerSkirt.position.set(0, L.chassisCenterY - L.coreH * 0.42, L.chassisCenterZ + 0.008 * S);
    packSwayPivot.add(lowerSkirt);

    // Recessed central radiator louver bay (+Z outer face)
    const intakeBay = markNamedPart(makeMesh(
        'central_intake_bay',
        makeRecessedPanel(L.coreW * 0.58, L.coreH * 0.30, 0.036 * S, 0.016 * S, 0.020 * S, 0.005 * S, { upAxis: '+z' }),
        matTrim
    ));
    intakeBay.position.set(0, L.chassisCenterY - 0.035 * S, L.chassisCenterZ + L.coreD * 0.5 + 0.010 * S);
    packSwayPivot.add(intakeBay);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(
            `intake_louver_${i + 1}`,
            makeRoundedBox(L.coreW * 0.44, 0.012 * S, 0.022 * S, 0.003 * S, 2, 2.2),
            matSteel
        );
        slat.position.set(0, L.chassisCenterY - 0.068 * S + i * 0.032 * S, L.chassisCenterZ + L.coreD * 0.5 + 0.012 * S);
        slat.rotation.x = 0.28;
        packSwayPivot.add(slat);
    }

    // Center micro-status LED strip
    const ledStrip = makeMesh(
        'chassis_status_led',
        makeRoundedBox(L.coreW * 0.30, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.2),
        matCore,
        false
    );
    ledStrip.position.set(0, L.chassisCenterY + L.coreH * 0.14, L.chassisCenterZ + L.coreD * 0.5 + 0.008 * S);
    packSwayPivot.add(ledStrip);

    // Mount unit stencil decal cleanly on upper carapace +Z face
    mountSurfaceDecal('booster_stencil_decal', upperCarapace, matStencilDecal, [L.coreW * 0.70, L.coreH * 0.24], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packSwayPivot
    });

    // Chunky brass tie-down rivets on outer corners
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.014 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rv = makeMesh(`hull_rivet_${sx < 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            rv.position.set(sx * L.coreW * 0.39, L.chassisCenterY + sy * L.coreH * 0.36, L.chassisCenterZ + L.coreD * 0.5 + 0.002 * S);
            packSwayPivot.add(rv);
        }
    }

    // ---- 3. Prismatic Sliding Coolant Core Bay (pouch_slide_pivot -> core_pivot) ----
    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, L.chassisCenterY + L.coreH * 0.42, L.chassisCenterZ + 0.006 * S], {
        role: 'coolant_core_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 0.095 * S] }, defaultOpenRatio: deployAmount
    }));
    const pouchSlideOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', { rot: [0, 0, 0], pos: [0, deployAmount * 0.095 * S, 0] });

    const coreCap = markNamedPart(makeMesh(
        'coolant_core_shroud',
        makeRoundedBox(L.coreW * 0.54, 0.064 * S, L.coreD * 0.72, 0.014 * S, { segments: 2, smoothness: 2.35, taper: 0.88 }),
        matPrimary
    ));
    coreCap.position.set(0, 0.054 * S, 0);
    pouchSlideOffset.add(coreCap);

    // Top radiator heat-sink fins on sliding cap (top-down polish)
    for (let i = -2; i <= 2; i++) {
        const rFin = makeMesh(
            `top_radiator_fin_${i + 3}`,
            makeRoundedBox(0.010 * S, 0.022 * S, L.coreD * 0.54, 0.003 * S, 2, 2.2),
            matSteel
        );
        rFin.position.set(i * 0.022 * S, 0.088 * S, 0);
        pouchSlideOffset.add(rFin);
    }

    const coreCollar = makeMesh(
        'coolant_core_collar',
        makeLatheProfile([
            [0, -0.052 * S], [L.rCore * 1.32, -0.052 * S], [L.rCore * 1.42, -0.036 * S],
            [L.rCore * 1.42, 0.020 * S], [L.rCore * 1.24, 0.032 * S], [0, 0.032 * S]
        ], lodSeg(16, 10)),
        matTrim
    );
    pouchSlideOffset.add(coreCollar);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pouchSlideOffset, [0, -0.006 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('plasma_core_crystal', makeFaceted(new THREE.OctahedronGeometry(L.rCore * 1.15, 0)), matCore, false));
    const coreRing = makeMesh(
        'plasma_core_ring',
        makeLatheProfile([
            [0, -0.012 * S], [L.rCore * 1.36, -0.012 * S], [L.rCore * 1.44, 0],
            [L.rCore * 1.36, 0.012 * S], [0, 0.012 * S]
        ], lodSeg(14, 10)),
        matBrass
    );
    corePivot.add(coreRing);

    // ---- 4. Hero Asymmetry: Left Coolant Tank (-X) & Right Telemetry Antenna (+X) ----
    const tankX = -L.coreW * 0.34;
    const tankY = L.chassisCenterY + L.coreH * 0.46;
    const tankZ = L.chassisCenterZ - 0.010 * S;
    const fuelTank = markNamedPart(makeMesh(
        'aux_coolant_tank_l',
        makeLatheProfile([
            [0, -0.072 * S], [L.rTank * 0.82, -0.072 * S], [L.rTank, -0.056 * S],
            [L.rTank, 0.056 * S], [L.rTank * 0.86, 0.072 * S], [0, 0.072 * S]
        ], lodSeg(16, 10)),
        matBrass
    ));
    fuelTank.position.set(tankX, tankY, tankZ);
    packSwayPivot.add(fuelTank);

    mountSurfaceDecal('coolant_pressure_gauge', fuelTank, matGaugeDecal, [L.rTank * 1.50, L.rTank * 1.50], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: packSwayPivot
    });

    const hoseGeo = makeTaperedTube([
        [tankX, tankY - 0.055 * S, tankZ],
        [tankX - 0.042 * S, tankY - 0.115 * S, tankZ + 0.036 * S],
        [tankX - 0.015 * S, L.chassisCenterY + 0.015 * S, L.chassisCenterZ + 0.028 * S]
    ], [0.010 * S, 0.011 * S, 0.010 * S], 10, 8);
    packSwayPivot.add(makeMesh('coolant_flex_hose_l', hoseGeo, matStrap));

    // Right (+X) Telemetry Pod + Whip Antenna + Glass Optical Sensor
    const sensorPod = markNamedPart(makeMesh(
        'telemetry_pod_r',
        makeRoundedBox(0.058 * S, 0.072 * S, 0.066 * S, 0.012 * S, 2, 2.3),
        matTrim
    ));
    sensorPod.position.set(L.coreW * 0.36, L.chassisCenterY + L.coreH * 0.46, L.chassisCenterZ + 0.010 * S);
    packSwayPivot.add(sensorPod);

    const sensorLens = makeMesh(
        'telemetry_sensor_lens',
        makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.012 * S, 0.018 * S], [0, 0.020 * S]
        ], 12),
        matGlass
    );
    sensorLens.rotation.x = Math.PI * 0.5;
    sensorLens.position.set(L.coreW * 0.36, L.chassisCenterY + L.coreH * 0.46, L.chassisCenterZ + 0.040 * S);
    packSwayPivot.add(sensorLens);

    const antennaMast = makeMesh(
        'telemetry_antenna_r',
        makeTaperedTube([
            [L.coreW * 0.38, L.chassisCenterY + L.coreH * 0.52, L.chassisCenterZ + 0.008 * S],
            [L.coreW * 0.42, L.chassisCenterY + L.coreH * 0.88, L.chassisCenterZ - 0.014 * S]
        ], [0.008 * S, 0.003 * S], 8, 6),
        matSteel
    );
    packSwayPivot.add(antennaMast);

    const antennaTip = makeMesh(
        'telemetry_beacon_tip',
        makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)),
        matCore,
        false
    );
    antennaTip.position.set(L.coreW * 0.42, L.chassisCenterY + L.coreH * 0.89, L.chassisCenterZ - 0.014 * S);
    packSwayPivot.add(antennaTip);

    // ---- 5. Twin Vectoring Thruster Pods (Back-Mount Handedness: -X = Left, +X = Right) ----
    const nozzleProfile = [
        [0, 0.055 * S],
        [L.rNozzleTop * 0.82, 0.055 * S],
        [L.rNozzleTop, 0.032 * S],
        [L.rNozzleTop * 0.88, -0.012 * S],
        [L.rNozzleBell, -0.088 * S],
        [L.rNozzleBell * 0.88, -0.095 * S],
        [L.rNozzleTop * 0.72, -0.020 * S],
        [L.rNozzleTop * 0.62, 0.018 * S],
        [0, 0.018 * S]
    ];
    const nozzleGeo = makeLatheProfile(nozzleProfile, lodSeg(18, 12));

    const throatProfile = [
        [0, -0.014 * S], [L.rNozzleTop * 0.60, -0.014 * S], [L.rNozzleTop * 0.54, -0.030 * S], [0, -0.030 * S]
    ];
    const throatGeo = makeLatheProfile(throatProfile, lodSeg(14, 10));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;

        // Solid mechanical gimbal bridge embedding into both hull and thruster pod
        makeStrutBetween(
            `thruster_pylon_${side}`,
            [sgn * (L.coreW * 0.42), L.thrusterY + 0.038 * S, L.thrusterZ - 0.008 * S],
            [sgn * (L.thrusterX - 0.012 * S), L.thrusterY + 0.028 * S, L.thrusterZ],
            [0.024 * S, 0.020 * S],
            matSteel,
            { embed: 0.020 * S, radialSeg: 8, parent: packSwayPivot }
        );

        const thrusterPivot = markNamedPart(mountPivotAtLocal(`thruster_${side}_pivot`, packSwayPivot, [sgn * L.thrusterX, L.thrusterY, L.thrusterZ], {
            role: 'thruster_gimbal', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: side === 'l' ? { x: [-15, 25], z: [-20, 10] } : { x: [-15, 25], z: [-10, 20] }
        }));
        const thrusterOffset = makeOffsetGroup(thrusterPivot, `thruster_${side}_offset`, {
            rot: [deployAmount * 0.22, 0, sgn * deployAmount * 0.14],
            pos: [0, 0, 0]
        });

        const nacelle = markNamedPart(makeMesh(
            `thruster_nacelle_${side}`,
            makeRoundedBox(0.118 * S, 0.235 * S, 0.124 * S, 0.024 * S, { segments: 2, smoothness: 2.5, taper: 0.88 }),
            matPrimary
        ));
        nacelle.position.set(0, -0.015 * S, 0);
        thrusterOffset.add(nacelle);

        const intakeCrown = makeMesh(
            `thruster_intake_cap_${side}`,
            makeRoundedBox(0.098 * S, 0.048 * S, 0.106 * S, 0.014 * S, 2, 2.3),
            matTrim
        );
        intakeCrown.position.set(0, 0.112 * S, 0);
        thrusterOffset.add(intakeCrown);

        const sideGuard = makeMesh(
            `thruster_armor_cheek_${side}`,
            makeRoundedBox(0.034 * S, 0.175 * S, 0.092 * S, 0.010 * S, 2, 2.35),
            matTrim
        );
        sideGuard.position.set(sgn * 0.056 * S, -0.018 * S, 0.008 * S);
        thrusterOffset.add(sideGuard);

        const nozzleMesh = markNamedPart(makeMesh(`thruster_nozzle_${side}`, nozzleGeo, matSteel));
        nozzleMesh.position.set(0, -0.145 * S, 0);
        thrusterOffset.add(nozzleMesh);

        const throatGlow = makeMesh(`thruster_throat_glow_${side}`, throatGeo, matCore, false);
        throatGlow.position.set(0, -0.145 * S, 0);
        thrusterOffset.add(throatGlow);

        // 4 vernier vectoring petals around nozzle bell
        for (let p = 0; p < 4; p++) {
            const ang = (p * Math.PI * 0.5) + Math.PI * 0.25;
            const petal = makeMesh(
                `thruster_petal_${side}_${p + 1}`,
                makeRoundedBox(0.032 * S, 0.056 * S, 0.012 * S, 0.004 * S, 2, 2.2),
                matBrass
            );
            const rPet = L.rNozzleBell * 0.94;
            petal.position.set(Math.sin(ang) * rPet, -0.205 * S, Math.cos(ang) * rPet);
            petal.rotation.y = ang;
            petal.rotation.x = -0.22 - deployAmount * 0.18;
            thrusterOffset.add(petal);
        }

        // Moving VFX thruster socket on thrusterOffset
        addSocket(`thruster_fx_${side}`, thrusterOffset, [0, -L.nozzleExitDrop, 0], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });

        addCollider({
            name: `col_thruster_${side}`, type: 'capsule', parentNode: thrusterOffset,
            center: [0, -0.055 * S, 0], radius: 0.072 * S, height: 0.34 * S, axis: 'y', layer: 'equipment'
        });
    }

    // ---- 6. Optional Articulated Stabilizer Aero-Fins (hasAeroFins) ----
    if (hasAeroFins) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const finPivot = markNamedPart(mountPivotAtLocal(`aero_fin_${side}_pivot`, packSwayPivot, [sgn * L.finPivotX, L.finPivotY, L.finPivotZ], {
                role: 'aero_stabilizer', kind: 'rigid_pivot', order: 'XYZ', axes: ['z', 'y'],
                limitsDeg: side === 'l' ? { z: [-45, 20], y: [-25, 20] } : { z: [-20, 45], y: [-20, 25] }
            }));
            const finOffset = makeOffsetGroup(finPivot, `aero_fin_${side}_offset`, {
                rot: [0, -sgn * deployAmount * 0.18, sgn * (0.12 + deployAmount * 0.44)],
                pos: [0, 0, 0]
            });

            const hingeHub = makeMesh(
                `aero_fin_hinge_${side}`,
                makeRoundedBox(0.044 * S, 0.054 * S, 0.052 * S, 0.012 * S, 2, 2.3),
                matSteel
            );
            finOffset.add(hingeHub);

            const finPts = [
                [0, -0.025 * S],
                [sgn * 0.105 * S, 0.020 * S],
                [sgn * 0.255 * S, 0.245 * S],
                [sgn * 0.195 * S, 0.275 * S],
                [sgn * 0.055 * S, 0.135 * S],
                [0, 0.045 * S]
            ];
            if (sgn < 0) finPts.reverse();
            const finGeo = makeBeveledExtrude(finPts, 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });
            const finBlade = markNamedPart(makeMesh(`aero_fin_blade_${side}`, finGeo, matPrimary));
            finBlade.position.set(0, 0, -0.011 * S);
            finOffset.add(finBlade);

            const finRootRib = makeMesh(
                `aero_fin_rib_${side}`,
                makeRoundedBox(0.088 * S, 0.032 * S, 0.030 * S, 0.007 * S, 2, 2.3),
                matTrim
            );
            finRootRib.position.set(sgn * 0.068 * S, 0.062 * S, 0);
            finRootRib.rotation.z = sgn * 0.68;
            finOffset.add(finRootRib);

            const tipStrip = makeMesh(
                `aero_fin_tip_led_${side}`,
                makeRoundedBox(0.014 * S, 0.068 * S, 0.016 * S, 0.004 * S, 2, 2.2),
                matCore,
                false
            );
            tipStrip.position.set(sgn * 0.215 * S, 0.238 * S, 0);
            tipStrip.rotation.z = -sgn * 0.56;
            finOffset.add(tipStrip);

            addCollider({
                name: `col_fin_${side}`, type: 'box', parentNode: finOffset,
                center: [sgn * 0.125 * S, 0.135 * S, 0],
                rot: [0, 0, sgn * 0.65],
                halfExtents: [0.13 * S, 0.055 * S, 0.025 * S],
                layer: 'equipment'
            });
        }
    }

    // ---- 7. Mandatory Root Socket & Primary Hull Collider ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addCollider({
        name: 'col_booster_hull', type: 'box', parentNode: packSwayPivot,
        center: [0, L.chassisCenterY, L.chassisCenterZ],
        halfExtents: [L.coreW * 0.54, L.coreH * 0.54, L.coreD * 0.58],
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