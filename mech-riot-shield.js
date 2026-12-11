// Asset: mech_riot_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield / scifi_trooper) | Rig: handheld_showcase
// Grip centered at [0,0,0], shield ballistic face toward +Z, articulated bunker wings & rear arm cradle.

export const meta = {
    id: 'mech_riot_shield',
    name: 'Mech Riot Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'ballistic_cover', 'energy_core', 'deployable_wings'],
    sceneTags: ['shield', 'riot_shield', 'mech', 'scifi', 'tactical', 'heavy_armor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_cobalt', options: ['aegis_cobalt', 'hazard_industrial', 'stealth_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.94, step: 0.08 },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.24, min: 1.00, max: 1.48, step: 0.12 },
        hasBunkerWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aegis Riot Tower',
            values: { colorway: 'aegis_cobalt', accentColor: '', shieldWidth: 0.78, shieldHeight: 1.24, hasBunkerWings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Breacher Buckler',
            values: { colorway: 'stealth_obsidian', accentColor: '', shieldWidth: 0.62, shieldHeight: 1.00, hasBunkerWings: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Siege Bulwark',
            values: { colorway: 'hazard_industrial', accentColor: '', shieldWidth: 0.94, shieldHeight: 1.48, hasBunkerWings: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night-Ops Strobe',
            values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', shieldWidth: 0.86, shieldHeight: 1.24, hasBunkerWings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Assault Striker',
            values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', shieldWidth: 0.70, shieldHeight: 1.12, hasBunkerWings: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mech_plasma_baton', 'tactical_breacher_mech', 'mech_shoulder_turret', 'mobile_barrier_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_cobalt', 'hazard_industrial', 'stealth_obsidian'], 'aegis_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldWidth = clamp(options.shieldWidth, 0.62, 0.94, 0.78);
    const shieldHeight = clamp(options.shieldHeight, 1.00, 1.48, 1.24);
    const hasBunkerWings = options.hasBunkerWings !== undefined ? Boolean(options.hasBunkerWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shieldWidth, shieldHeight, hasBunkerWings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        aegis_cobalt: {
            armor: '#2D4B73', trim: '#DCE4EC', frame: '#2E343D', steel: '#B4C0CC',
            rubber: '#252930', strap: '#3F4652', glass: '#6EC8F5', glow: '#00E5FF', stripe: '#F2B632'
        },
        hazard_industrial: {
            armor: '#D99B26', trim: '#2B3038', frame: '#343A44', steel: '#B8C2CC',
            rubber: '#22262C', strap: '#4A3E32', glass: '#7BD4F0', glow: '#FF9E2C', stripe: '#E8EBF0'
        },
        stealth_obsidian: {
            armor: '#323842', trim: '#525B68', frame: '#20242B', steel: '#9AA6B4',
            rubber: '#1C2026', strap: '#2E343E', glass: '#5AB8E8', glow: '#38E8FF', stripe: '#C93B4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        w: shieldWidth * S,
        h: shieldHeight * S,
        thickZ: 0.076 * S,
        plateBackZ: 0.068 * S,
        plateCenterZ: 0.106 * S,
        plateFrontZ: 0.144 * S,
        rGrip: 0.024 * S,
        gripLen: 0.24 * S,
        rBolt: 0.013 * S,
        rCore: 0.052 * S,
        wingW: shieldWidth * 0.26 * S,
        wingH: shieldHeight * 0.56 * S,
        wingThick: 0.044 * S,
        hasBunkerWings: hasBunkerWings ? 1 : 0
    });

    const matArmor = makeMat('mat_shield_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_shield_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.22, hdrMetalness: 0.55
    });
    const matFrame = makeMat('mat_shield_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.78, microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_shield_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_shield_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_shield_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_shield_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.44,
        depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_shield_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_armor) matByName.mat_shield_armor.color.set(p.armor);
        if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
        if (matByName.mat_shield_frame) matByName.mat_shield_frame.color.set(p.frame);
        if (matByName.mat_shield_steel) matByName.mat_shield_steel.color.set(p.steel);
        if (matByName.mat_shield_strap) matByName.mat_shield_strap.color.set(p.strap);
        if (matByName.mat_shield_core) {
            matByName.mat_shield_core.color.set(g);
            setDayEmissive(matByName.mat_shield_core, g, 0.38);
            setNightEmissive(matByName.mat_shield_core, g, 1.55);
        }
    });

    // 1. Primary Sculpted Ballistic Hull (Hex-Chamfered Tower Silhouette)
    const hw = L.w * 0.5;
    const hh = L.h * 0.5;
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.72, hh],
        [hw * 0.72, hh],
        [hw, hh * 0.76],
        [hw, -hh * 0.68],
        [hw * 0.78, -hh],
        [-hw * 0.78, -hh],
        [-hw, -hh * 0.68],
        [-hw, hh * 0.76]
    ], L.thickZ, 0.014 * S, { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2 }), 0.14);
    const hullMesh = markNamedPart(makeMesh('shield_main_hull', hullGeo, matArmor));
    hullMesh.position.set(0, 0, L.plateCenterZ);
    animGroup.add(hullMesh);
    hullGeo.dispose();

    // Inner dark ballistic edge-frame backing collar (slightly inset in Z, proud on sides)
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.75, hh * 1.02],
        [hw * 0.75, hh * 1.02],
        [hw * 1.03, hh * 0.77],
        [hw * 1.03, -hh * 0.69],
        [hw * 0.81, -hh * 1.02],
        [-hw * 0.81, -hh * 1.02],
        [-hw * 1.03, -hh * 0.69],
        [-hw * 1.03, hh * 0.77]
    ], 0.036 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2 }), 0.12);
    const rimMesh = markNamedPart(makeMesh('shield_perimeter_bumper', rimGeo, matFrame));
    rimMesh.position.set(0, 0, L.plateBackZ + 0.018 * S);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // 2. Upper Recessed Ballistic Viewport & Armored Brow
    const vpY = L.h * 0.24;
    const vpW = L.w * 0.64;
    const vpH = L.h * 0.16;
    const vpFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        vpW, vpH, 0.044 * S, 0.030 * S, 0.024 * S, 0.008 * S, { face: '+z' }
    ), 0.14);
    const vpFrame = markNamedPart(makeMesh('shield_viewport_frame', vpFrameGeo, matFrame));
    vpFrame.position.set(0, vpY, L.plateFrontZ + 0.012 * S);
    animGroup.add(vpFrame);
    vpFrameGeo.dispose();

    const glassGeo = makeRoundedBox(vpW - 0.056 * S, vpH - 0.056 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const vpGlass = markNamedPart(makeMesh('shield_viewport_glass', glassGeo, matGlass, false));
    vpGlass.position.set(0, vpY, L.plateFrontZ + 0.020 * S);
    animGroup.add(vpGlass);
    glassGeo.dispose();

    const mulGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, vpH - 0.046 * S, 0.018 * S, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const mul = makeMesh(`viewport_mullion_${sx > 0 ? 'l' : 'r'}`, mulGeo, matSteel);
        mul.position.set(sx * vpW * 0.19, vpY, L.plateFrontZ + 0.028 * S);
        animGroup.add(mul);
    }
    mulGeo.dispose();

    const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.68, 0.042 * S],
        [hw * 0.68, 0.042 * S],
        [hw * 0.80, -0.028 * S],
        [-hw * 0.80, -0.028 * S]
    ], 0.038 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const browMesh = markNamedPart(makeMesh('shield_top_brow', browGeo, matTrim));
    browMesh.position.set(0, L.h * 0.39, L.plateFrontZ + 0.016 * S);
    animGroup.add(browMesh);
    browGeo.dispose();

    // Top Tactical Strobe Bar
    const strobeW = L.w * 0.44;
    const strobeY = hh - 0.018 * S;
    const strobeGeo = bakeConvexEdgeHighlight(makeRoundedBox(strobeW, 0.056 * S, 0.064 * S, 0.012 * S, 2, 2.4));
    const strobeHousing = markNamedPart(makeMesh('shield_strobe_housing', strobeGeo, matFrame));
    strobeHousing.position.set(0, strobeY, L.plateFrontZ - 0.010 * S);
    animGroup.add(strobeHousing);
    strobeGeo.dispose();

    const lensGeo = makeRoundedBox(strobeW * 0.24, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    for (const [idx, ox] of [-0.30, 0, 0.30].entries()) {
        const lens = makeMesh(`shield_strobe_lens_${idx + 1}`, lensGeo, matCore, false);
        lens.position.set(ox * strobeW, strobeY, L.plateFrontZ + 0.022 * S);
        animGroup.add(lens);
    }
    lensGeo.dispose();

    // Hero Asymmetry: Left-Crown Tactical Sensor & Comms Whip Antenna Pod
    const podX = hw * 0.62;
    const podY = hh - 0.045 * S;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, 0.072 * S, 0.014 * S, 2, 2.4));
    const sensorPod = markNamedPart(makeMesh('shield_sensor_pod', podGeo, matFrame));
    sensorPod.position.set(podX, podY, L.plateCenterZ + 0.008 * S);
    animGroup.add(sensorPod);
    podGeo.dispose();

    const antH = 0.22 * S;
    const antGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.014 * S, 0.03 * S],
        [0.008 * S, 0.05 * S], [0.005 * S, antH - 0.018 * S],
        [0.010 * S, antH - 0.008 * S], [0, antH]
    ], 10);
    const antMesh = markNamedPart(makeMesh('shield_comms_antenna', antGeo, matSteel));
    antMesh.position.set(podX + 0.016 * S, podY + 0.034 * S, L.plateCenterZ + 0.004 * S);
    animGroup.add(antMesh);
    antGeo.dispose();

    const beaconGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
    const beaconMesh = makeMesh('shield_sensor_beacon', beaconGeo, matCore, false);
    beaconMesh.position.set(podX, podY + 0.006 * S, L.plateCenterZ + 0.046 * S);
    animGroup.add(beaconMesh);
    beaconGeo.dispose();

    // 3. Central Kinetic Barrier Emitter & Core Pivot
    const coreY = -0.015 * S;
    const collarR = L.rCore * 1.65;
    const collarPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        collarPts.push([Math.cos(a) * collarR, Math.sin(a) * collarR]);
    }
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, 0.044 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.15);
    const coreCollar = markNamedPart(makeMesh('shield_core_collar', collarGeo, matSteel));
    coreCollar.position.set(0, coreY, L.plateFrontZ + 0.018 * S);
    animGroup.add(coreCollar);
    collarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, L.plateFrontZ + 0.044 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const coreGem = makeMesh('shield_core_emitter', gemGeo, matCore, false);
    coreGem.scale.set(1.0, 1.0, 0.62);
    corePivot.add(coreGem);
    gemGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.rCore * 1.45, 0.016 * S, 0.005 * S, 2, 2.4));
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const fin = makeMesh(`shield_core_vane_${i + 1}`, finGeo, matSteel);
        fin.position.set(Math.cos(a) * L.rCore * 0.92, Math.sin(a) * L.rCore * 0.92, -0.006 * S);
        fin.rotation.z = a;
        corePivot.add(fin);
    }
    finGeo.dispose();

    // Diagonal armored gusset ribs radiating from core collar
    for (const sx of [-1, 1]) {
        makeStrutBetween(`front_rib_up_${sx > 0 ? 'l' : 'r'}`,
            [sx * collarR * 0.72, coreY + collarR * 0.45, L.plateFrontZ + 0.016 * S],
            [sx * hw * 0.84, L.h * 0.14, L.plateFrontZ + 0.004 * S],
            [0.020 * S, 0.016 * S], matFrame, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(`front_rib_dn_${sx > 0 ? 'l' : 'r'}`,
            [sx * collarR * 0.72, coreY - collarR * 0.45, L.plateFrontZ + 0.016 * S],
            [sx * hw * 0.84, -L.h * 0.14, L.plateFrontZ + 0.004 * S],
            [0.020 * S, 0.016 * S], matFrame, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 4. Lower Ballistic Glacis Plate, Tactical Decal & Bottom Breaching Ram
    const glacisY = -L.h * 0.255;
    const glacisW = L.w * 0.78;
    const glacisH = L.h * 0.26;
    const glacisGeo = bakeConvexEdgeHighlight(makeRoundedBox(glacisW, glacisH, 0.034 * S, 0.012 * S, 2, 2.5));
    const lowerGlacis = markNamedPart(makeMesh('shield_lower_glacis', glacisGeo, matArmor));
    lowerGlacis.position.set(0, glacisY, L.plateFrontZ + 0.012 * S);
    animGroup.add(lowerGlacis);
    glacisGeo.dispose();

    const decalMat = makeCanvasDecal('mat_shield_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.armor;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);

        // Hazard chevron band at bottom
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.rect(34, h - 108, w - 68, 66);
        ctx2d.clip();
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(34, h - 108, w - 68, 66);
        ctx2d.fillStyle = pal.frame;
        for (let x = -60; x < w + 60; x += 52) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 108);
            ctx2d.lineTo(x + 26, h - 108);
            ctx2d.lineTo(x - 10, h - 42);
            ctx2d.lineTo(x - 36, h - 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.restore();

        // Tactical unit stencil text
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AEGIS-04', w * 0.5, h * 0.34, w - 96);

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('HEAVY RIOT UNIT', w * 0.5, h * 0.56, w - 96);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24 });

    mountSurfaceDecal('shield_tactical_decal', lowerGlacis, decalMat, [glacisW * 0.82, glacisH * 0.78], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Bottom Heavy Breaching Skid & Twin Ram Spikes
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.72, 0.078 * S, 0.056 * S, 0.014 * S, 2, 2.5));
    const bottomSkid = markNamedPart(makeMesh('shield_breach_bumper', skidGeo, matFrame));
    bottomSkid.position.set(0, -hh + 0.036 * S, L.plateFrontZ + 0.008 * S);
    animGroup.add(bottomSkid);
    skidGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.034 * S, 0.044 * S], [0.034 * S, 0.044 * S],
        [0.022 * S, -0.056 * S], [0, -0.072 * S], [-0.022 * S, -0.056 * S]
    ], 0.046 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const spike = makeMesh(`shield_ram_spike_${sx > 0 ? 'l' : 'r'}`, spikeGeo, matSteel);
        spike.position.set(sx * hw * 0.44, -hh - 0.016 * S, L.plateFrontZ + 0.006 * S);
        animGroup.add(spike);
    }
    spikeGeo.dispose();

    // Chunky Domed Armor Rivets (front corners & glacis bolts)
    const rivetGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    const rivetCoords = [
        [-hw * 0.78, hh * 0.66], [hw * 0.78, hh * 0.66],
        [-hw * 0.84, 0.02 * S], [hw * 0.84, 0.02 * S],
        [-hw * 0.78, -hh * 0.62], [hw * 0.78, -hh * 0.62]
    ];
    for (const [idx, [rx, ry]] of rivetCoords.entries()) {
        const riv = makeMesh(`shield_front_rivet_${idx + 1}`, rivetGeo, matSteel);
        riv.position.set(rx, ry, L.plateFrontZ + 0.006 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 5. Optional Articulated Deployable Bunker Wings (Structure Knob)
    if (hasBunkerWings) {
        const wingPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, L.wingH * 0.46],
            [L.wingW * 0.76, L.wingH * 0.50],
            [L.wingW, L.wingH * 0.34],
            [L.wingW, -L.wingH * 0.34],
            [L.wingW * 0.76, -L.wingH * 0.50],
            [0, -L.wingH * 0.46]
        ], L.wingThick, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
        const wingStripGeo = makeRoundedBox(0.016 * S, L.wingH * 0.54, 0.014 * S, 0.004 * S, 2, 2.4);
        const knuckleGeo = makeLatheProfile([
            [0, -0.042 * S], [0.024 * S, -0.042 * S], [0.026 * S, 0.042 * S], [0, 0.042 * S]
        ], 10);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, animGroup, [
                sgn * (hw + 0.008 * S), -0.015 * S, L.plateCenterZ
            ], {
                role: 'hinge_flap', order: 'XYZ', axes: ['y'],
                limitsDeg: { y: sgn > 0 ? [-55, 25] : [-25, 55] }
            }));

            const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [0, sgn * -0.36, 0] });

            const wingGeoCopy = wingPlateGeo.clone();
            if (sgn < 0) {
                wingGeoCopy.scale(-1, 1, 1);
                // Invert triangle winding after X mirror so outward normals stay positive
                const idxAttr = wingGeoCopy.index;
                if (idxAttr) {
                    for (let i = 0; i < idxAttr.count; i += 3) {
                        const b = idxAttr.getX(i + 1);
                        const c = idxAttr.getX(i + 2);
                        idxAttr.setX(i + 1, c);
                        idxAttr.setX(i + 2, b);
                    }
                    idxAttr.needsUpdate = true;
                }
            }
            const wingMesh = markNamedPart(makeMesh(`shield_bunker_wing_${side}`, wingGeoCopy, matArmor));
            wingMesh.position.set(0, 0, 0);
            wingOffset.add(wingMesh);
            wingGeoCopy.dispose();

            const trimEdgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.wingH * 0.66, L.wingThick * 1.14, 0.008 * S, 2, 2.4));
            const trimEdge = makeMesh(`wing_edge_bumper_${side}`, trimEdgeGeo, matFrame);
            trimEdge.position.set(sgn * (L.wingW - 0.010 * S), 0, 0);
            wingOffset.add(trimEdge);
            trimEdgeGeo.dispose();

            const lightStrip = makeMesh(`wing_status_strip_${side}`, wingStripGeo, matCore, false);
            lightStrip.position.set(sgn * (L.wingW * 0.56), 0, L.wingThick * 0.52);
            wingOffset.add(lightStrip);

            for (const hy of [-L.wingH * 0.28, L.wingH * 0.28]) {
                const kn = makeMesh(`wing_hinge_${side}_${hy > 0 ? 'top' : 'bot'}`, knuckleGeo, matSteel);
                kn.position.set(0, hy, 0);
                wingOffset.add(kn);
            }

            addAutoCollider(wingPivot, { name: `col_shield_wing_${side}`, type: 'box', parentNode: wingPivot, layer: 'equipment' });
        }
        wingPlateGeo.dispose();
        wingStripGeo.dispose();
        knuckleGeo.dispose();
    }

    // 6. Rear Exo-Frame, Primary Grip at [0,0,0], Forearm Cradle & Power Pack (-Z Detail)
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.26, L.h * 0.84, 0.036 * S, 0.010 * S, 2, 2.4));
    const rearSpine = markNamedPart(makeMesh('shield_rear_spine', spineGeo, matFrame));
    rearSpine.position.set(0, 0, L.plateBackZ - 0.010 * S);
    animGroup.add(rearSpine);
    spineGeo.dispose();

    const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.78, 0.068 * S, 0.030 * S, 0.009 * S, 2, 2.4));
    for (const [tag, by] of [['top', L.h * 0.28], ['bot', -L.h * 0.28]]) {
        const brace = makeMesh(`shield_rear_brace_${tag}`, braceGeo, matFrame);
        brace.position.set(0, by, L.plateBackZ - 0.008 * S);
        animGroup.add(brace);
    }
    braceGeo.dispose();

    // Primary Sculpted Tactical Grip strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matRubber, metal: matSteel, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'shield_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Upper & Lower Heavy Grip Clevis Struts bridging [0,0,0] handle into rear spine
    makeStrutBetween('grip_clevis_top',
        [0, gripRes.topY - 0.006 * S, 0], [0, gripRes.topY + 0.036 * S, L.plateBackZ],
        [0.018 * S, 0.022 * S], matSteel, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween('grip_clevis_bot',
        [0, gripRes.pommelBottomY + 0.010 * S, 0], [0, gripRes.pommelBottomY - 0.032 * S, L.plateBackZ],
        [0.018 * S, 0.022 * S], matSteel, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    // Forearm Shock Pad & Twin Retention Straps on +X side of rear face
    const padX = Math.min(hw * 0.56, 0.20 * S);
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.044 * S, 0.014 * S, 2, 2.4));
    const armPad = markNamedPart(makeMesh('shield_forearm_pad', padGeo, matRubber));
    armPad.position.set(padX, 0, L.plateBackZ - 0.024 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, 0.024 * S, 0.006 * S, 2, 2.4));
    for (const [idx, sy] of [-0.068 * S, 0.068 * S].entries()) {
        const strapGeo = makeTaperedTube([
            [padX - 0.056 * S, sy, L.plateBackZ - 0.010 * S],
            [padX - 0.064 * S, sy, L.plateBackZ - 0.095 * S],
            [padX, sy, L.plateBackZ - 0.132 * S],
            [padX + 0.064 * S, sy, L.plateBackZ - 0.095 * S],
            [padX + 0.056 * S, sy, L.plateBackZ - 0.010 * S]
        ], 0.020 * S, 14, 6, { profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`shield_arm_strap_${idx + 1}`, strapGeo, matStrap));
        strapGeo.dispose();

        const bkl = makeMesh(`shield_strap_buckle_${idx + 1}`, buckleGeo, matSteel);
        bkl.position.set(padX, sy, L.plateBackZ - 0.132 * S);
        animGroup.add(bkl);
    }
    buckleGeo.dispose();

    // Secondary Offhand Assist Bar on -X side
    const offX = -padX;
    const barGeo = makeLatheProfile([
        [0, -0.095 * S], [0.018 * S, -0.095 * S], [0.018 * S, 0.095 * S], [0, 0.095 * S]
    ], 10);
    const assistBar = markNamedPart(makeMesh('shield_offhand_bar', barGeo, matRubber));
    assistBar.position.set(offX, 0.02 * S, 0.008 * S);
    animGroup.add(assistBar);
    barGeo.dispose();

    for (const oy of [-0.088 * S, 0.088 * S]) {
        makeStrutBetween(`offhand_strut_${oy > 0 ? 'top' : 'bot'}`,
            [offX, 0.02 * S + oy, 0.008 * S], [offX, 0.02 * S + oy, L.plateBackZ],
            [0.014 * S, 0.016 * S], matSteel, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Rear Power Cell Pack & Armored Energy Conduit
    const packY = -L.h * 0.28;
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.068 * S, 0.014 * S, 2, 2.4));
    const powerPack = markNamedPart(makeMesh('shield_power_cell', packGeo, matTrim));
    powerPack.position.set(0, packY, L.plateBackZ - 0.036 * S);
    animGroup.add(powerPack);
    packGeo.dispose();

    const chargeGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const chargeLed = makeMesh('shield_charge_indicator', chargeGeo, matCore, false);
    chargeLed.position.set(0, packY + 0.024 * S, L.plateBackZ - 0.070 * S);
    animGroup.add(chargeLed);
    chargeGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [0.042 * S, packY + 0.056 * S, L.plateBackZ - 0.036 * S],
        [0.085 * S, packY + 0.14 * S, L.plateBackZ - 0.042 * S],
        [0.065 * S, coreY - 0.04 * S, L.plateBackZ - 0.028 * S],
        [0.018 * S, coreY, L.plateBackZ + 0.010 * S]
    ], 0.014 * S, 12, 8, { profile: 'round' });
    animGroup.add(makeMesh('shield_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // 7. Standard Hardware Sockets & Physics Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('grip_offhand', animGroup, [offX, 0.02 * S, 0.008 * S], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, coreY, L.plateFrontZ + 0.082 * S], [0, 0, 0], {
        accepts: ['vfx_impact', 'vfx_muzzle', 'vfx_trail']
    });

    addAutoCollider([hullMesh, rimMesh, rearSpine], {
        name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment'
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