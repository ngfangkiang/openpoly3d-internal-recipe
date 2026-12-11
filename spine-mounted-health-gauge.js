// Asset: spine_mounted_health_gauge | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack / spine-mounted bio-telemetry rig) | Rig: hinge_mechanism
// Features: S-curved vertebral armor cage, glowing segmented health cells, sliding med-cartridge, stasis dial pod

export const meta = {
    id: 'spine_mounted_health_gauge',
    name: 'Spine-Mounted Health Gauge',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'health_telemetry', 'prismatic_cartridge', 'hinged_shroud'],
    sceneTags: ['spine_gauge', 'health_bar', 'scifi', 'cybernetic', 'backpack', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rig_industrial', options: ['rig_industrial', 'med_white', 'stealth_ops'] },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        segmentCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasStasisPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'RIG Industrial Full',
            values: { colorway: 'rig_industrial', strapMode: 'tucked', openAmount: 0.0, segmentCount: 8, hasStasisPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Med-Lite',
            values: { colorway: 'med_white', strapMode: 'tucked', openAmount: 0.0, segmentCount: 6, hasStasisPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Harness Rig',
            values: { colorway: 'rig_industrial', strapMode: 'worn', openAmount: 0.5, segmentCount: 10, hasStasisPod: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Stealth Alert',
            values: { colorway: 'stealth_ops', strapMode: 'tucked', openAmount: 0.75, segmentCount: 8, hasStasisPod: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Field Medic Worn',
            values: { colorway: 'med_white', strapMode: 'worn', openAmount: 0.25, segmentCount: 6, hasStasisPod: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['scifi_eva_helmet', 'tactical_plasma_cutter', 'medkit_stasis_pack', 'cyber_trooper_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rig_industrial', 'med_white', 'stealth_ops'], 'rig_industrial');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const segmentCount = clampInt(options.segmentCount, 6, 10, 8);
    const hasStasisPod = options.hasStasisPod !== undefined ? Boolean(options.hasStasisPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, openAmount, segmentCount, hasStasisPod, nightMode, scale: S });

    const PALETTES = {
        rig_industrial: { armor: '#6E4726', chassis: '#2E333B', metal: '#B8C4D0', strap: '#5A3A22', core: '#00E5FF', activeFrac: 0.88, badgeBg: '#2E333B', badgeFg: '#00E5FF', label: 'RIG-09' },
        med_white: { armor: '#EEF5FB', chassis: '#3A414A', metal: '#D4A24C', strap: '#525964', core: '#2EE88A', activeFrac: 1.0, badgeBg: '#1E2A32', badgeFg: '#2EE88A', label: 'MED-04' },
        stealth_ops: { armor: '#3A414A', chassis: '#1E2229', metal: '#7A828E', strap: '#2E333B', core: '#FF9E2C', activeFrac: 0.62, badgeBg: '#1A1C22', badgeFg: '#FF9E2C', label: 'OPS-77' }
    };
    const pal = PALETTES[colorway] || PALETTES.rig_industrial;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const spineH = (0.44 + (segmentCount - 6) * 0.032) * S;
    const mountZ = Math.max(0.018 * S, (clr.mountZ || 0.012) * S);
    const L = strictLayout({
        S,
        mountZ,
        spineH,
        spineTopY: spineH * 0.50,
        spineBotY: -spineH * 0.50,
        pivotY: spineH * 0.34,
        hubW: 0.165 * S,
        hubH: 0.115 * S,
        hubD: 0.072 * S,
        railX: 0.056 * S,
        ribW: 0.132 * S,
        ribD: 0.054 * S,
        cellW: 0.054 * S,
        cellD: 0.032 * S,
        rPod: 0.052 * S,
        podX: 0.105 * S,
        podY: 0.045 * S,
        podZ: 0.068 * S,
        cartX: -0.098 * S,
        cartY: -0.065 * S,
        cartZ: 0.058 * S,
        cartSlideMax: 0.088 * S,
        rBolt: 0.008 * S,
        rTube: 0.012 * S
    });

    const matArmor = makeMat('mat_armor_primary', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matChassis = makeMat('mat_chassis_dark', 'secondary_trim', {
        color: pal.chassis, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_metal_rail', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrap = makeMat('mat_strap_harness', 'cloth_accent', {
        color: pal.strap, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matCore = makeMat('mat_health_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCellOff = makeMat('mat_cell_inactive', 'secondary_trim', {
        color: '#252B33', roughness: 0.22, metalness: 0.14
    });
    const matGlass = makeMat('mat_glass_shield', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });

    const matHudDecal = makeCanvasDecal('mat_decal_hud', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.badgeFg;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.badgeFg;
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.5, h * 0.42, w - 36);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('BIO-LINK V4', w * 0.5, h * 0.74, w - 40);
    }, {
        width: 256, height: 128, roughness: 0.28, metalness: 0.08,
        emissive: pal.badgeFg, emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: pal.badgeFg, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.badgeFg, nightEmissiveIntensity: 0.65
    });

    const matStasisDecal = makeCanvasDecal('mat_decal_stasis', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#181E26';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A4554';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = 16;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, -Math.PI * 0.75, Math.PI * 0.45);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('O2', cx, cy - 12, w * 0.5);
        ctx.fillStyle = pal.core;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('94%', cx, cy + 26, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08,
        emissive: pal.core, emissiveIntensity: nightMode ? 0.85 : 0.20,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rig_industrial;
        if (matByName.mat_armor_primary) matByName.mat_armor_primary.color.set(p.armor);
        if (matByName.mat_chassis_dark) matByName.mat_chassis_dark.color.set(p.chassis);
        if (matByName.mat_metal_rail) matByName.mat_metal_rail.color.set(p.metal);
        if (matByName.mat_strap_harness) matByName.mat_strap_harness.color.set(p.strap);
        if (matByName.mat_health_core) {
            matByName.mat_health_core.color.set(p.core);
            setDayEmissive(matByName.mat_health_core, p.core, 0.45);
            setNightEmissive(matByName.mat_health_core, p.core, 1.55);
        }
    });

    // ---- 1. Back-Mount Cradle & Straps (on animGroup at z >= 0) ----
    const upperPad = markNamedPart(makeMesh('mount_pad_upper', makeRoundedBox(0.15 * S, 0.095 * S, 0.024 * S, 0.008 * S, 2, 2.4), matChassis));
    upperPad.position.set(0, L.pivotY, 0.012 * S);
    const lowerPad = markNamedPart(makeMesh('mount_pad_lower', makeRoundedBox(0.125 * S, 0.085 * S, 0.024 * S, 0.008 * S, 2, 2.4), matChassis));
    lowerPad.position.set(0, L.spineBotY + 0.055 * S, 0.012 * S);
    const mountBridge = makeMesh('mount_spine_bridge', makeRoundedBox(0.068 * S, L.spineH * 0.78, 0.020 * S, 0.006 * S, 2, 2.3), matMetal);
    mountBridge.position.set(0, L.spineBotY + L.spineH * 0.44, 0.016 * S);
    animGroup.add(upperPad, lowerPad, mountBridge);

    for (const [bx, by, tag] of [[-0.055, L.pivotY, 'ul'], [0.055, L.pivotY, 'ur'], [-0.044, L.spineBotY + 0.055 * S, 'll'], [0.044, L.spineBotY + 0.055 * S, 'lr']]) {
        const bolt = makeMesh(`mount_clasp_${tag}`, makeRoundedBox(0.022 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.3), matMetal);
        bolt.position.set(bx * S, by, 0.022 * S);
        animGroup.add(bolt);
    }

    if (strapMode === 'worn') {
        for (const [sgn, side] of [[-1, 'l'], [1, 'r']]) {
            const startAnchor = [sgn * 0.068 * S, L.pivotY + 0.025 * S, 0.018 * S];
            const endAnchor = [sgn * 0.062 * S, L.spineBotY + 0.055 * S, 0.018 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder', strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: true
            });
            const strapMesh = markNamedPart(makeMesh(`harness_strap_${side}`, strapGeo, matStrap));
            animGroup.add(strapMesh);

            const buckleTop = makeMesh(`strap_buckle_top_${side}`, makeRoundedBox(0.042 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.4), matMetal);
            buckleTop.position.set(startAnchor[0], startAnchor[1], startAnchor[2] + 0.006 * S);
            const buckleBot = makeMesh(`strap_buckle_bot_${side}`, makeRoundedBox(0.042 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.4), matMetal);
            buckleBot.position.set(endAnchor[0], endAnchor[1], endAnchor[2] + 0.006 * S);
            animGroup.add(buckleTop, buckleBot);
        }
    }

    // ---- 2. Main Articulated Spine Assembly (pack_sway_pivot) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.pivotY, L.mountZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Helper: ergonomic S-curve profile in packSwayPivot local space (y from +0.06*S down to -(L.spineH - 0.08*S))
    const yTopLocal = 0.055 * S;
    const yBotLocal = -(L.spineH - 0.115 * S);
    const evalSpineZ = (u) => {
        // u=0 at top thoracic hub, u=1 at lower lumbar cap; bows smoothly outward (+Z)
        return (0.048 + Math.sin(u * Math.PI) * 0.024 - u * 0.006) * S;
    };

    // Twin structural titanium spine rails
    for (const [sgn, side] of [[-1, 'l'], [1, 'r']]) {
        const railPts = [];
        for (let i = 0; i <= 6; i++) {
            const u = i / 6;
            const y = yTopLocal + (yBotLocal - yTopLocal) * u;
            const z = evalSpineZ(u) - 0.006 * S;
            const x = sgn * (L.railX * (1.0 - u * 0.14));
            railPts.push([x, y, z]);
        }
        packSwayPivot.add(markNamedPart(makeMesh(`spine_rail_${side}`, makeTaperedTube(railPts, [0.014 * S, 0.011 * S], 14, 8), matMetal)));
    }

    // Central spine backing channel
    const spineMidY = (yTopLocal + yBotLocal) * 0.5;
    const spineCoreLen = Math.abs(yTopLocal - yBotLocal);
    const backChannel = markNamedPart(makeMesh('spine_core_channel', makeRoundedBox(0.086 * S, spineCoreLen * 0.96, 0.036 * S, 0.010 * S, 2, 2.4), matChassis));
    backChannel.position.set(0, spineMidY, 0.036 * S);
    packSwayPivot.add(backChannel);

    // Sculpted Vertebral Armor Ribs & Glowing Health Cells
    const activeCells = Math.max(1, Math.round(segmentCount * pal.activeFrac));
    const cellPitch = (spineCoreLen * 0.78) / segmentCount;
    const cellStartY = yBotLocal + spineCoreLen * 0.12;

    for (let i = 0; i < segmentCount; i++) {
        const uFromBot = (i + 0.5) / segmentCount;
        const uFromTop = 1.0 - uFromBot;
        const y = cellStartY + (i + 0.5) * cellPitch;
        const zBase = evalSpineZ(uFromTop);
        const taper = 0.84 + Math.sin(uFromBot * Math.PI) * 0.22;

        // Flanking armor vertebra collars (left & right wings around central glowing cell)
        const ribMesh = makeMesh(`vertebra_rib_${i + 1}`, makeRoundedBox(L.ribW * taper, cellPitch * 0.62, L.ribD, 0.009 * S, 2, 2.4), matArmor);
        ribMesh.position.set(0, y, zBase - 0.004 * S);
        packSwayPivot.add(ribMesh);

        // Glowing or inactive health bar cell proud of the vertebra rib
        const isLit = i < activeCells;
        const cellMesh = makeMesh(`health_cell_${i + 1}`, makeRoundedBox(L.cellW * taper, cellPitch * 0.66, L.cellD, 0.007 * S, 2, 2.5), isLit ? matCore : matCellOff);
        cellMesh.position.set(0, y, zBase + 0.022 * S);
        packSwayPivot.add(cellMesh);

        // Micro-hardware bolts on alternating vertebrae
        if (i % 2 === 0) {
            for (const [sgn, side] of [[-1, 'l'], [1, 'r']]) {
                const rivet = makeMesh(`vertebra_bolt_${i + 1}_${side}`, new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6), matMetal);
                rivet.rotation.z = Math.PI * 0.5;
                rivet.position.set(sgn * (L.ribW * taper * 0.5 + 0.002 * S), y, zBase - 0.002 * S);
                packSwayPivot.add(rivet);
            }
        }
    }

    // Outer Protective Curved Glass Tube Shield over Health Cells
    const glassPts = [];
    for (let i = 0; i <= 6; i++) {
        const u = i / 6;
        const y = (yTopLocal - 0.035 * S) + ((yBotLocal + 0.035 * S) - (yTopLocal - 0.035 * S)) * u;
        const z = evalSpineZ(u) + 0.028 * S;
        glassPts.push([0, y, z]);
    }
    const glassTube = markNamedPart(makeMesh('health_glass_shield', makeTaperedTube(glassPts, [0.036 * S, 0.032 * S], 14, 12, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1] }), matGlass, false));
    packSwayPivot.add(glassTube);

    // Lower Lumbar Manifold Cap
    const lumbarCap = markNamedPart(makeMesh('lumbar_manifold_cap', makeRoundedBox(0.135 * S, 0.068 * S, 0.072 * S, 0.016 * S, 2, 2.5), matArmor));
    lumbarCap.position.set(0, yBotLocal, 0.044 * S);
    const lumbarVent = makeMesh('lumbar_exhaust_grille', makeRecessedPanel(0.082 * S, 0.034 * S, 0.022 * S, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }), matChassis);
    lumbarVent.position.set(0, yBotLocal, 0.074 * S);
    packSwayPivot.add(lumbarCap, lumbarVent);

    // ---- 3. Upper Thoracic Hub, Energy Core & Hinged Diagnostic Shroud ----
    const upperHub = markNamedPart(makeMesh('thoracic_hub_body', makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.018 * S, 2, 2.45), matArmor));
    upperHub.position.set(0, yTopLocal + 0.012 * S, 0.044 * S);
    packSwayPivot.add(upperHub);

    // Recessed diagnostic bay inside upper hub (revealed when flap opens)
    const diagBay = makeMesh('thoracic_diag_bay', makeRecessedPanel(0.102 * S, 0.056 * S, 0.024 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }), matChassis);
    diagBay.position.set(0, yTopLocal + 0.018 * S, 0.074 * S);
    const diagStrip = makeMesh('thoracic_diag_strip', makeRoundedBox(0.064 * S, 0.016 * S, 0.010 * S, 0.003 * S, 2, 2.3), matCore, false);
    diagStrip.position.set(0, yTopLocal + 0.018 * S, 0.078 * S);
    packSwayPivot.add(diagBay, diagStrip);

    // Standard core_pivot on thoracic hub
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, yTopLocal + 0.018 * S, 0.088 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRing = makeMesh('core_emitter_ring', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 16), matMetal);
    const coreGem = makeMesh('core_telemetry_gem', makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matCore, false);
    coreGem.position.set(0, 0, 0.004 * S);
    corePivot.add(coreRing, coreGem);

    // Hinged Protective Shroud Flap (flap_lid_pivot at upper-rear rim)
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, yTopLocal + L.hubH * 0.48 + 0.012 * S, 0.026 * S], {
        role: 'diagnostic_shroud', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const flapOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const flapPlate = markNamedPart(makeMesh('shroud_flap_plate', makeRoundedBox(0.145 * S, 0.048 * S, 0.072 * S, 0.012 * S, 2, 2.4), matArmor));
    flapPlate.position.set(0, 0.016 * S, 0.036 * S);
    const flapCrest = makeMesh('shroud_flap_crest', makeRoundedBox(0.092 * S, 0.018 * S, 0.046 * S, 0.005 * S, 2, 2.3), matMetal);
    flapCrest.position.set(0, 0.042 * S, 0.032 * S);
    flapOffset.add(flapPlate, flapCrest);
    mountSurfaceDecal('shroud_hud_decal', flapPlate, matHudDecal, [0.105 * S, 0.032 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: flapOffset
    });

    // ---- 4. Left-Flank Ejectable Bio-Cartridge (pouch_slide_pivot) & Transceiver ----
    const cartBay = markNamedPart(makeMesh('cartridge_bay_housing', makeRoundedBox(0.056 * S, 0.135 * S, 0.058 * S, 0.012 * S, 2, 2.4), matChassis));
    cartBay.position.set(L.cartX, L.cartY, L.cartZ);
    const cartBridge = makeStrutBetween('cartridge_mount_strut', [-0.042 * S, L.cartY, 0.046 * S], [L.cartX + 0.012 * S, L.cartY, L.cartZ], [0.014 * S, 0.014 * S], matMetal, { embed: 0.016 * S, parent: packSwayPivot });
    packSwayPivot.add(cartBay, cartBridge);

    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [L.cartX, L.cartY + 0.015 * S, L.cartZ], {
        role: 'cartridge_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.cartSlideMax] }, defaultOpenRatio: openAmount
    }));
    const cartOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', { pos: [0, openAmount * L.cartSlideMax, 0] });
    const cartBody = markNamedPart(makeMesh('med_cartridge_vial', makeRoundedBox(0.038 * S, 0.108 * S, 0.038 * S, 0.010 * S, 2, 2.5), matArmor));
    const cartGlowBand = makeMesh('med_cartridge_glow', makeRoundedBox(0.042 * S, 0.032 * S, 0.042 * S, 0.008 * S, 2, 2.4), matCore, false);
    cartGlowBand.position.set(0, 0.010 * S, 0);
    const cartCap = makeMesh('med_cartridge_cap', makeRoundedBox(0.044 * S, 0.022 * S, 0.044 * S, 0.006 * S, 2, 2.3), matMetal);
    cartCap.position.set(0, 0.056 * S, 0);
    cartOffset.add(cartBody, cartGlowBand, cartCap);

    // Compact left-upper comms transceiver stub
    const antennaPts = [[-0.072 * S, yTopLocal + 0.036 * S, 0.044 * S], [-0.095 * S, yTopLocal + 0.088 * S, 0.036 * S], [-0.106 * S, yTopLocal + 0.135 * S, 0.030 * S]];
    const antennaMesh = markNamedPart(makeMesh('comms_antenna_mast', makeTaperedTube(antennaPts, [0.011 * S, 0.005 * S], 10, 8), matMetal));
    const antennaTip = makeMesh('comms_antenna_led', new THREE.SphereGeometry(0.0085 * S, 8, 8), matCore, false);
    antennaTip.position.set(-0.106 * S, yTopLocal + 0.138 * S, 0.030 * S);
    packSwayPivot.add(antennaMesh, antennaTip);

    // ---- 5. Asymmetric Right-Flank Circular Stasis / O2 Dial Pod ----
    if (hasStasisPod) {
        const podLathe = makeLatheProfile([
            [0, -0.022 * S], [L.rPod * 0.88, -0.022 * S], [L.rPod, -0.012 * S],
            [L.rPod, 0.014 * S], [L.rPod * 0.90, 0.022 * S], [0, 0.022 * S]
        ], 20);
        const podMesh = markNamedPart(makeMesh('stasis_dial_pod', podLathe, matArmor));
        podMesh.rotation.x = Math.PI * 0.5;
        podMesh.position.set(L.podX, L.podY, L.podZ);
        packSwayPivot.add(podMesh);

        const podBezel = makeMesh('stasis_dial_bezel', new THREE.TorusGeometry(L.rPod * 0.86, 0.007 * S, 8, 20), matMetal);
        podBezel.position.set(L.podX, L.podY, L.podZ + 0.020 * S);
        const podGlass = makeMesh('stasis_dial_glass', new THREE.SphereGeometry(L.rPod * 0.80, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.42), matGlass, false);
        podGlass.rotation.x = Math.PI * 0.5;
        podGlass.position.set(L.podX, L.podY, L.podZ + 0.004 * S);
        packSwayPivot.add(podBezel, podGlass);

        mountSurfaceDecal('stasis_dial_face', podMesh, matStasisDecal, [L.rPod * 1.56, L.rPod * 1.56], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: packSwayPivot
        });

        const podStrut = makeStrutBetween('stasis_pod_arm', [0.048 * S, L.podY + 0.010 * S, 0.046 * S], [L.podX - 0.014 * S, L.podY, L.podZ - 0.008 * S], [0.014 * S, 0.012 * S], matMetal, { embed: 0.016 * S, parent: packSwayPivot });
        const hosePts = [
            [L.podX, L.podY - L.rPod * 0.72, L.podZ - 0.004 * S],
            [L.podX + 0.012 * S, L.podY - 0.105 * S, L.podZ + 0.006 * S],
            [0.082 * S, yBotLocal + 0.042 * S, 0.056 * S],
            [0.046 * S, yBotLocal + 0.008 * S, 0.046 * S]
        ];
        const hoseMesh = markNamedPart(makeMesh('stasis_coolant_hose', makeTaperedTube(hosePts, [L.rTube, L.rTube * 0.92], 14, 8), matChassis));
        packSwayPivot.add(podStrut, hoseMesh);

        addCollider({
            name: 'col_stasis_pod', type: 'sphere', parentNode: packSwayPivot,
            center: [L.podX, L.podY, L.podZ], radius: L.rPod * 1.08, layer: 'equipment'
        });
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('vfx_status_slot', corePivot, [0, 0, 0.024 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_mount_cradle', type: 'box', parentNode: animGroup,
        center: [0, 0, 0.016 * S], halfExtents: [0.082 * S, L.spineH * 0.46, 0.022 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_spine_gauge', type: 'box', parentNode: packSwayPivot,
        center: [0, spineMidY, 0.054 * S], halfExtents: [0.115 * S, L.spineH * 0.54, 0.052 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}