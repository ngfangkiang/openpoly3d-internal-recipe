// Asset: mech_jump_jet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Back-mounted articulated mecha jump jet with twin vectoring thrusters, retractable fusion vent core, and optional folding stabilizer fins.

export const meta = {
    id: 'mech_jump_jet',
    name: 'Mech Jump Jet',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'vectoring_thrusters', 'deployable_vents'],
    sceneTags: ['mech', 'jetpack', 'thruster', 'scifi', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'hazard_yellow', 'stealth_cobalt'] },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasStabilizerFins: { type: 'boolean', group: 'structure', default: true },
        deployAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Flight Ready',
            values: { colorway: 'vanguard_white', strapMode: 'tucked', pauldronsTier: 2, hasStabilizerFins: true, deployAmount: 0.2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Recon Pack',
            values: { colorway: 'stealth_cobalt', strapMode: 'tucked', pauldronsTier: 1, hasStabilizerFins: false, deployAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Assault Overdrive',
            values: { colorway: 'hazard_yellow', strapMode: 'worn', pauldronsTier: 3, hasStabilizerFins: true, deployAmount: 0.8, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Afterburner',
            values: { colorway: 'stealth_cobalt', strapMode: 'tucked', pauldronsTier: 2, hasStabilizerFins: true, deployAmount: 1.0, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Industrial Harness Rig',
            values: { colorway: 'hazard_yellow', strapMode: 'worn', pauldronsTier: 1, hasStabilizerFins: false, deployAmount: 0.4, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['scifi_pilot_helmet', 'mech_plasma_carbine', 'thruster_plume_vfx', 'tactical_exo_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, inferEquipmentRoleProfile, evalWearableClearance,
        makeTorsoConformedStrap, registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'hazard_yellow', 'stealth_cobalt'], 'vanguard_white');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasStabilizerFins = options.hasStabilizerFins !== undefined ? Boolean(options.hasStabilizerFins) : true;
    const deployAmount = clamp(options.deployAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pauldronsTier, hasStabilizerFins, deployAmount, nightMode, scale: S });

    const PALETTES = {
        vanguard_white: { primary: '#E8EEF5', trim: '#C93B4B', metal: '#525964', brass: '#D4A24C', pad: '#2E333B', glow: '#00E5FF', decalBg: '#2E333B', decalStripe: '#FF9E2C' },
        hazard_yellow: { primary: '#E5A823', trim: '#3A414A', metal: '#4B525C', brass: '#D4A24C', pad: '#262A30', glow: '#FF9E2C', decalBg: '#262A30', decalStripe: '#E5A823' },
        stealth_cobalt: { primary: '#2F558C', trim: '#3A414A', metal: '#7A8696', brass: '#B8C4D0', pad: '#232830', glow: '#00E5FF', decalBg: '#1E242E', decalStripe: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        mountZ: Math.max(0.022 * S, (clr.mountZ || 0.022) * S),
        swayPivotY: 0.06 * S,
        coreW: 0.28 * S,
        coreH: 0.36 * S,
        coreD: 0.16 * S,
        podOffsetX: (0.215 + (pauldronsTier - 1) * 0.024) * S,
        podY: -0.02 * S,
        podZ: 0.105 * S,
        rTank: 0.072 * S,
        tankH: 0.30 * S,
        rNozzleTop: 0.044 * S,
        rNozzleNeck: 0.032 * S,
        rNozzleBot: 0.064 * S,
        nozzleH: 0.115 * S,
        rGimbal: 0.036 * S,
        ventSlideMax: 0.12 * S,
        rCanister: 0.030 * S,
        rRivet: 0.0085 * S,
        strapX: Math.min(0.145 * S, (clr.torsoHalfW || 0.16) * 0.78 * S),
        strapTopY: 0.15 * S,
        strapBotY: -0.14 * S
    });

    const matPrimary = makeMat('mat_jet_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.12, hdrMetalness: 0.22, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.18, hdrMetalness: 0.34
    });
    const matMetal = makeMat('mat_jet_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrass = makeMat('mat_jet_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPad = makeMat('mat_jet_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_jet_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_jet_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_jet_nav_red', 'emissive_core', {
        color: '#FF3B6B', roughness: 0.14, metalness: 0.10,
        emissive: '#FF3B6B', emissiveIntensity: nightMode ? 1.3 : 0.2,
        dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.2,
        nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.3
    });

    const decalStencilMat = makeCanvasDecal('decal_jumpjet_stencil', (ctx, w, h) => {
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.decalStripe;
        const stripeW = w * 0.10;
        for (let x = -h; x < w + h; x += stripeW * 2.2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.36, h * 0.72);
            ctx.lineTo(x + h * 0.36, h * 0.72);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#E8EEF5';
        ctx.lineWidth = Math.max(4, w * 0.015);
        ctx.strokeRect(w * 0.05, h * 0.08, w * 0.90, h * 0.84);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `900 ${Math.round(h * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('JJ-07', w * 0.5, h * 0.33, w * 0.80);
        ctx.fillStyle = pal.decalStripe;
        ctx.font = `700 ${Math.round(h * 0.12)}px monospace`;
        ctx.fillText('JUMP THRUSTER', w * 0.5, h * 0.57, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12, transparent: false });

    const decalGaugeMat = makeCanvasDecal('decal_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1E232A';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.74, Math.PI * 0.8, Math.PI * 1.9);
        ctx.stroke();
        ctx.strokeStyle = '#FF3B6B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.74, Math.PI * 1.9, Math.PI * 2.25);
        ctx.stroke();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.56, cy - rad * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `700 ${Math.round(h * 0.14)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.48, w * 0.45);
    }, { width: 256, height: 256, roughness: 0.22, metalness: 0.10, clipCircle: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        if (matByName.mat_jet_primary) matByName.mat_jet_primary.color.set(p.primary);
        if (matByName.mat_jet_trim) matByName.mat_jet_trim.color.set(p.trim);
        if (matByName.mat_jet_metal) matByName.mat_jet_metal.color.set(p.metal);
        if (matByName.mat_jet_brass) matByName.mat_jet_brass.color.set(p.brass);
        if (matByName.mat_jet_pad) matByName.mat_jet_pad.color.set(p.pad);
        if (matByName.mat_jet_glow) {
            matByName.mat_jet_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_jet_glow, p.glow, 0.35);
            setNightEmissive(matByName.mat_jet_glow, p.glow, 1.55);
        }
        if (matByName.mat_jet_nav_red) {
            setDayEmissive(matByName.mat_jet_nav_red, '#FF3B6B', 0.2);
            setNightEmissive(matByName.mat_jet_nav_red, '#FF3B6B', 1.3);
        }
    });

    // ---- 1. Stationary Back-Mount Plate & Harness Clamps (on animGroup) ----
    const mountPlate = markNamedPart(makeMesh('back_mount_plate', makeRoundedBox(0.22 * S, 0.28 * S, 0.028 * S, 0.010 * S, 2, 2.4), matMetal));
    mountPlate.position.set(0, 0.0, L.mountZ * 0.55);
    animGroup.add(mountPlate);

    const thermalPad = makeMesh('thermal_back_pad', makeRoundedBox(0.18 * S, 0.23 * S, 0.018 * S, 0.008 * S, 2, 2.5), matPad);
    thermalPad.position.set(0, -0.005 * S, 0.009 * S);
    animGroup.add(thermalPad);

    for (const [idx, yOff] of [0.095 * S, -0.095 * S].entries()) {
        const lockClamp = makeMesh(`spine_lock_clamp_${idx + 1}`, makeRoundedBox(0.12 * S, 0.036 * S, 0.034 * S, 0.009 * S, 2, 2.4), matBrass);
        lockClamp.position.set(0, yOff, L.mountZ * 0.85);
        animGroup.add(lockClamp);
    }

    if (strapMode === 'worn') {
        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const startAnchor = [sgn * L.strapX, L.strapTopY, L.mountZ * 0.8];
            const endAnchor = [sgn * L.strapX * 1.05, L.strapBotY, L.mountZ * 0.8];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.042 * S,
                strapThick: 0.014 * S,
                clearance: 0.012 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            animGroup.add(markNamedPart(makeMesh(`harness_strap_${side}`, strapGeo, matPad)));

            const buckle = makeMesh(`harness_buckle_${side}`, makeRoundedBox(0.052 * S, 0.040 * S, 0.022 * S, 0.006 * S, 2, 2.3), matBrass);
            buckle.position.set(sgn * L.strapX, L.strapTopY - 0.01 * S, L.mountZ * 0.9);
            animGroup.add(buckle);
        }
    }

    // ---- 2. Main Articulated Pack Chassis (pack_sway_pivot) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.mountZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const chassisCenterY = -L.swayPivotY;
    const chassisCenterZ = L.coreD * 0.56;

    const coreHull = markNamedPart(makeMesh('reactor_core_hull', makeRoundedBox(L.coreW, L.coreH, L.coreD, 0.028 * S, { segments: 3, smoothness: 2.35, taper: 1.08 }), matPrimary));
    coreHull.position.set(0, chassisCenterY, chassisCenterZ);
    packSwayPivot.add(coreHull);

    const yokePts = [
        [-L.coreW * 0.58, 0.0],
        [-L.coreW * 0.44, 0.075 * S],
        [L.coreW * 0.44, 0.075 * S],
        [L.coreW * 0.58, 0.0],
        [L.coreW * 0.48, -0.045 * S],
        [-L.coreW * 0.48, -0.045 * S]
    ];
    const upperYoke = markNamedPart(makeMesh('upper_armor_yoke', makeBeveledExtrude(yokePts, L.coreD * 0.86, 0.012 * S, { axis: 'z', bevelSegments: 2 }), matTrim));
    upperYoke.position.set(0, chassisCenterY + L.coreH * 0.44, chassisCenterZ - 0.008 * S);
    packSwayPivot.add(upperYoke);

    const lowerHeatSkirt = makeMesh('lower_heat_skirt', makeRoundedBox(L.coreW * 0.86, 0.08 * S, L.coreD * 0.82, 0.018 * S, { segments: 2, smoothness: 2.3, taper: 0.88 }), matMetal);
    lowerHeatSkirt.position.set(0, chassisCenterY - L.coreH * 0.48, chassisCenterZ - 0.006 * S);
    packSwayPivot.add(lowerHeatSkirt);

    const outerChestBay = makeMesh('outer_armor_bay', makeRecessedPanel(L.coreW * 0.72, L.coreH * 0.42, 0.028 * S, 0.020 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matMetal);
    outerChestBay.position.set(0, chassisCenterY - 0.04 * S, chassisCenterZ + L.coreD * 0.50 + 0.010 * S);
    packSwayPivot.add(outerChestBay);

    mountSurfaceDecal('jumpjet_stencil_decal', outerChestBay, decalStencilMat, [L.coreW * 0.56, L.coreH * 0.24], {
        face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.012 * S, conformToSurface: 'auto'
    });

    const carryHandle = makeMesh('top_carry_handle', makeTaperedTube([
        [-0.08 * S, chassisCenterY + L.coreH * 0.46, chassisCenterZ + 0.03 * S],
        [-0.07 * S, chassisCenterY + L.coreH * 0.58, chassisCenterZ + 0.06 * S],
        [0.07 * S, chassisCenterY + L.coreH * 0.58, chassisCenterZ + 0.06 * S],
        [0.08 * S, chassisCenterY + L.coreH * 0.46, chassisCenterZ + 0.03 * S]
    ], [0.012 * S, 0.013 * S, 0.013 * S, 0.012 * S], 14, 8), matMetal);
    packSwayPivot.add(carryHandle);

    for (const [idx, rx] of [-0.105 * S, 0.105 * S].entries()) {
        for (const [jIdx, ry] of [0.08 * S, -0.10 * S].entries()) {
            const rivet = makeMesh(`chassis_rivet_${idx}_${jIdx}`, new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.012 * S, 8), matBrass);
            rivet.rotation.x = Math.PI * 0.5;
            rivet.position.set(rx, chassisCenterY + ry, chassisCenterZ + L.coreD * 0.50 + 0.003 * S);
            packSwayPivot.add(rivet);
        }
    }

    // ---- 3. Retractable Top Heat-Sink Vent & Spinning Fusion Core (prismatic_slide) ----
    const ventSlidePivot = markNamedPart(mountPivotAtLocal('vent_slide_pivot', packSwayPivot, [0, chassisCenterY + L.coreH * 0.42, chassisCenterZ - 0.005 * S], {
        role: 'vent_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [0, L.ventSlideMax] }, defaultOpenRatio: deployAmount
    }));
    const ventSlideOffset = makeOffsetGroup(ventSlidePivot, 'vent_slide_offset', [0, 0, 0], [0, deployAmount * L.ventSlideMax * 0.92, 0]);

    const ventHousing = makeMesh('vent_core_housing', makeRoundedBox(0.16 * S, 0.10 * S, 0.11 * S, 0.018 * S, 2, 2.3), matMetal);
    ventHousing.position.set(0, 0.015 * S, 0);
    ventSlideOffset.add(ventHousing);

    const ventCap = makeMesh('vent_top_cap', makeRoundedBox(0.18 * S, 0.034 * S, 0.125 * S, 0.012 * S, 2, 2.4), matPrimary);
    ventCap.position.set(0, 0.072 * S, 0);
    ventSlideOffset.add(ventCap);

    for (const [fIdx, fx] of [-0.055 * S, 0, 0.055 * S].entries()) {
        const fin = makeMesh(`vent_cooling_fin_${fIdx + 1}`, makeRoundedBox(0.014 * S, 0.075 * S, 0.118 * S, 0.004 * S, 2, 2.2), matBrass);
        fin.position.set(fx, 0.022 * S, 0);
        ventSlideOffset.add(fin);
    }

    const coreGlassShroud = makeMesh('fusion_core_shroud', new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.075 * S, 16), matGlass, false);
    coreGlassShroud.position.set(0, 0.02 * S, 0);
    ventSlideOffset.add(coreGlassShroud);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ventSlideOffset, [0, 0.02 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('fusion_core_crystal', makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), matGlow, false));

    // ---- 4. Hinged Upper Boost Radiator Flap (flap_lid_pivot) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, chassisCenterY + L.coreH * 0.34, chassisCenterZ + L.coreD * 0.50], {
        role: 'radiator_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-75, 0] }, defaultOpenRatio: deployAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', [-deployAmount * 0.95, 0, 0]);

    const flapPlate = makeMesh('boost_flap_plate', makeRoundedBox(0.18 * S, 0.095 * S, 0.024 * S, 0.008 * S, 2, 2.3), matTrim);
    flapPlate.position.set(0, -0.048 * S, 0.012 * S);
    flapLidOffset.add(flapPlate);

    const flapGlowStrip = makeMesh('boost_flap_indicator', makeRoundedBox(0.12 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.2), matGlow, false);
    flapGlowStrip.position.set(0, -0.052 * S, 0.023 * S);
    flapLidOffset.add(flapGlowStrip);

    // ---- 5. Twin Articulated Vectoring Thruster Pods (Back-Mount Handedness: -X = Left, +X = Right) ----
    const tankProfile = [
        [0, -L.tankH * 0.50],
        [L.rTank * 0.68, -L.tankH * 0.48],
        [L.rTank * 0.96, -L.tankH * 0.34],
        [L.rTank, 0.0],
        [L.rTank * 0.98, L.tankH * 0.34],
        [L.rTank * 0.78, L.tankH * 0.46],
        [L.rTank * 0.42, L.tankH * 0.52],
        [0, L.tankH * 0.54]
    ];
    const nozzleProfile = [
        [0, 0.0],
        [L.rNozzleTop, 0.0],
        [L.rNozzleNeck, -L.nozzleH * 0.24],
        [L.rNozzleBot * 0.88, -L.nozzleH * 0.72],
        [L.rNozzleBot, -L.nozzleH],
        [L.rNozzleBot * 0.82, -L.nozzleH],
        [L.rNozzleNeck * 0.72, -L.nozzleH * 0.28],
        [0, -L.nozzleH * 0.24]
    ];

    for (const [idx, [side, sgn]] of [['l', -1], ['r', 1]].entries()) {
        // Mechanical bridge pylon connecting core chassis to thruster pod gimbal
        packSwayPivot.add(makeStrutBetween(
            `thruster_pylon_${side}`,
            [sgn * (L.coreW * 0.42), chassisCenterY + L.podY + 0.03 * S, chassisCenterZ],
            [sgn * L.podOffsetX, chassisCenterY + L.podY + 0.03 * S, L.podZ],
            [0.026 * S, 0.024 * S], matMetal, { embed: 0.022 * S }
        ));
        packSwayPivot.add(makeStrutBetween(
            `thruster_brace_bot_${side}`,
            [sgn * (L.coreW * 0.40), chassisCenterY + L.podY - 0.07 * S, chassisCenterZ - 0.01 * S],
            [sgn * (L.podOffsetX - 0.02 * S), chassisCenterY + L.podY - 0.05 * S, L.podZ],
            [0.016 * S, 0.015 * S], matBrass, { embed: 0.020 * S }
        ));

        const thrusterPivot = markNamedPart(mountPivotAtLocal(`thruster_${side}_pivot`, packSwayPivot, [sgn * L.podOffsetX, chassisCenterY + L.podY + 0.03 * S, L.podZ], {
            role: 'thruster_gimbal', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-35, 30] }, defaultOpenRatio: deployAmount
        }));
        const thrusterOffset = makeOffsetGroup(thrusterPivot, `thruster_${side}_offset`, [deployAmount * 0.34, 0, 0]);

        const gimbalCollar = makeMesh(`thruster_gimbal_collar_${side}`, new THREE.CylinderGeometry(L.rGimbal, L.rGimbal, 0.055 * S, 12), matBrass);
        gimbalCollar.rotation.z = Math.PI * 0.5;
        gimbalCollar.position.set(-sgn * (L.rTank * 0.85), 0, 0);
        thrusterOffset.add(gimbalCollar);

        const tankMesh = markNamedPart(makeMesh(`thruster_tank_${side}`, makeLatheProfile(tankProfile, 18), matPrimary));
        tankMesh.position.set(0, -0.02 * S, 0);
        thrusterOffset.add(tankMesh);

        const armorFairing = makeMesh(`thruster_fairing_${side}`, makeRoundedBox(L.rTank * 1.15, L.tankH * 0.72, L.rTank * 1.48, 0.020 * S, 2, 2.4), matTrim);
        armorFairing.position.set(sgn * (L.rTank * 0.48), 0.0, 0.012 * S);
        thrusterOffset.add(armorFairing);

        const intakeScoop = makeMesh(`thruster_intake_${side}`, makeRecessedPanel(L.rTank * 1.10, 0.068 * S, L.rTank * 1.10, 0.012 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }), matMetal);
        intakeScoop.position.set(0, L.tankH * 0.50 - 0.01 * S, 0);
        thrusterOffset.add(intakeScoop);

        for (const [bIdx, by] of [0.06 * S, -0.09 * S].entries()) {
            const band = makeMesh(`thruster_band_${side}_${bIdx + 1}`, new THREE.CylinderGeometry(L.rTank * 1.05, L.rTank * 1.05, 0.022 * S, 18), matMetal);
            band.position.set(0, by, 0);
            thrusterOffset.add(band);
        }

        const nozzleBell = markNamedPart(makeMesh(`thruster_nozzle_${side}`, makeLatheProfile(nozzleProfile, 18), matMetal));
        nozzleBell.position.set(0, -L.tankH * 0.50 - 0.01 * S, 0);
        thrusterOffset.add(nozzleBell);

        const nozzleCoreGlow = makeMesh(`thruster_throat_glow_${side}`, new THREE.CylinderGeometry(L.rNozzleNeck * 0.84, L.rNozzleBot * 0.72, L.nozzleH * 0.55, 14), matGlow, false);
        nozzleCoreGlow.position.set(0, -L.tankH * 0.50 - L.nozzleH * 0.58, 0);
        thrusterOffset.add(nozzleCoreGlow);

        addSocket(`thruster_fx_${idx + 1}`, thrusterOffset, [0, -L.tankH * 0.50 - L.nozzleH - 0.01 * S, 0], [Math.PI, 0, 0], {
            accepts: ['vfx_thruster']
        });

        // Optional Folding Stabilizer Winglets (structure knob)
        if (hasStabilizerFins) {
            const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, thrusterOffset, [sgn * (L.rTank * 0.92), L.tankH * 0.34, 0.01 * S], {
                role: 'stabilizer_fin', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 65] } : { z: [-65, 10] }, defaultOpenRatio: deployAmount
            }));
            const finFoldRad = sgn * (0.15 + deployAmount * 0.55);
            const finOffset = makeOffsetGroup(finPivot, `fin_${side}_offset`, [0, 0, -finFoldRad]);

            const finPts = [
                [0, -0.03 * S],
                [sgn * 0.24 * S, 0.14 * S],
                [sgn * 0.28 * S, 0.06 * S],
                [sgn * 0.08 * S, -0.09 * S],
                [0, -0.08 * S]
            ];
            const finBlade = markNamedPart(makeMesh(`stabilizer_fin_${side}`, makeBeveledExtrude(finPts, 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }), matPrimary));
            finOffset.add(finBlade);

            const finTipLight = makeMesh(`fin_nav_light_${side}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.2), side === 'l' ? matNavRed : matGlow, false);
            finTipLight.position.set(sgn * 0.25 * S, 0.10 * S, 0);
            finOffset.add(finTipLight);
        }

        addCollider({
            name: `col_thruster_${side}`, type: 'capsule', parentNode: thrusterPivot,
            center: [0, -0.05 * S, 0], radius: L.rTank * 1.15, height: L.tankH + L.nozzleH, axis: 'y', layer: 'equipment'
        });
    }

    // ---- 6. Asymmetric Tactical Focal Accents ----
    // Right side (+X local): Telemetry sensor pod & whip antenna
    const sensorPod = makeMesh('telemetry_sensor_pod', makeRoundedBox(0.064 * S, 0.095 * S, 0.068 * S, 0.014 * S, 2, 2.4), matMetal);
    sensorPod.position.set(L.coreW * 0.46, chassisCenterY + L.coreH * 0.48, chassisCenterZ + 0.01 * S);
    packSwayPivot.add(sensorPod);

    const sensorLed = makeMesh('telemetry_led', new THREE.SphereGeometry(0.011 * S, 10, 8), matGlow, false);
    sensorLed.position.set(L.coreW * 0.46, chassisCenterY + L.coreH * 0.50, chassisCenterZ + 0.046 * S);
    packSwayPivot.add(sensorLed);

    const whipAntenna = makeMesh('telemetry_whip_antenna', makeTaperedTube([
        [L.coreW * 0.46, chassisCenterY + L.coreH * 0.52, chassisCenterZ + 0.01 * S],
        [L.coreW * 0.50, chassisCenterY + L.coreH * 0.80, chassisCenterZ - 0.01 * S],
        [L.coreW * 0.54, chassisCenterY + L.coreH * 1.04, chassisCenterZ - 0.03 * S]
    ], [0.0085 * S, 0.0055 * S, 0.003 * S], 10, 8), matMetal);
    packSwayPivot.add(whipAntenna);

    // Left side (-X local): Pressurized auxiliary boost canister + gauge + braided propellant hose
    const auxCanister = makeMesh('aux_boost_canister', new THREE.CylinderGeometry(L.rCanister, L.rCanister, 0.14 * S, 14), matBrass);
    auxCanister.position.set(-L.coreW * 0.46, chassisCenterY - 0.10 * S, chassisCenterZ + 0.045 * S);
    packSwayPivot.add(auxCanister);

    const gaugeCap = makeMesh('canister_gauge_cap', new THREE.CylinderGeometry(L.rCanister * 0.92, L.rCanister * 0.92, 0.018 * S, 14), matMetal);
    gaugeCap.position.set(-L.coreW * 0.46, chassisCenterY - 0.026 * S, chassisCenterZ + 0.045 * S);
    packSwayPivot.add(gaugeCap);

    mountSurfaceDecal('pressure_gauge_decal', gaugeCap, decalGaugeMat, [L.rCanister * 1.55, L.rCanister * 1.55], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const fuelHose = makeMesh('propellant_feed_hose', makeTaperedTube([
        [-L.coreW * 0.46, chassisCenterY - 0.16 * S, chassisCenterZ + 0.045 * S],
        [-L.coreW * 0.52, chassisCenterY - 0.21 * S, chassisCenterZ + 0.075 * S],
        [-L.podOffsetX * 0.85, chassisCenterY - 0.12 * S, L.podZ + 0.02 * S]
    ], [0.011 * S, 0.011 * S, 0.010 * S], 12, 8), matPad);
    packSwayPivot.add(fuelHose);

    // ---- 7. Root Socket & Core Analytical Collider ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addCollider({
        name: 'col_jumpjet_core', type: 'box', parentNode: packSwayPivot,
        center: [0, chassisCenterY, chassisCenterZ],
        halfExtents: [L.coreW * 0.55, L.coreH * 0.55, L.coreD * 0.58], layer: 'equipment'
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