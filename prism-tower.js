// Asset: prism_tower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Allied Prism Defense Tower — Tapered armored pylon + 360 deg rotary focusing head + faceted crystal core

export const meta = {
    id: 'prism_tower',
    name: 'Allied Prism Defense Tower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_head', 'energy_core', 'night_beacon'],
    sceneTags: ['tower', 'prism', 'turret', 'rts', 'defense', 'laser', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_cobalt', options: ['allied_cobalt', 'desert_aegis', 'crimson_prism'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.8, step: 0.3 },
        emitterRings: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasCapacitorWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Cobalt Prism', values: { colorway: 'allied_cobalt', accentColor: '', towerHeight: 4.8, emitterRings: 2, hasCapacitorWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Pylon', values: { colorway: 'desert_aegis', accentColor: '', towerHeight: 4.0, emitterRings: 1, hasCapacitorWings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overcharged Citadel Spire', values: { colorway: 'allied_cobalt', accentColor: '#00E5FF', towerHeight: 5.8, emitterRings: 3, hasCapacitorWings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Charge Active', values: { colorway: 'crimson_prism', accentColor: '#FF3B6B', towerHeight: 5.1, emitterRings: 3, hasCapacitorWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Stripped Turret', values: { colorway: 'desert_aegis', accentColor: '#FF9E2C', towerHeight: 4.5, emitterRings: 2, hasCapacitorWings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tesla_coil_tower', 'rts_radar_uplink', 'power_capacitor_bank', 'perimeter_laser_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_cobalt', 'desert_aegis', 'crimson_prism'], 'allied_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.0, 5.8, 4.8);
    const emitterRings = clampInt(options.emitterRings, 1, 3, 2);
    const hasCapacitorWings = options.hasCapacitorWings !== undefined ? Boolean(options.hasCapacitorWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, emitterRings, hasCapacitorWings, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_cobalt: { armor: '#DCE4EE', faction: '#2F6FD6', trim: '#3A4350', stone: '#5E6672', brass: '#D4A24C', glass: '#8FD3F4', glow: '#00E5FF' },
        desert_aegis: { armor: '#E6D6BC', faction: '#C97B2B', trim: '#44413B', stone: '#6D675E', brass: '#C89B42', glass: '#9CE2F8', glow: '#FF9E2C' },
        crimson_prism: { armor: '#CFD6DF', faction: '#C93B4B', trim: '#323842', stone: '#545B66', brass: '#D6A856', glass: '#F6A8C0', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const headH = 1.48 * S;
    const plinthH = 0.30 * S;
    const bunkerH = 0.96 * S;
    const shaftH = Math.max(1.35 * S, (towerHeight * S) - plinthH - bunkerH - headH);
    const yawPivotY = plinthH + bunkerH + shaftH - 0.04 * S;

    const L = strictLayout({
        S,
        towerHeight,
        emitterRings,
        hasCapacitorWings,
        plinthH,
        rPlinth: 1.46 * S,
        bunkerW: 1.72 * S,
        bunkerH,
        bunkerD: 1.72 * S,
        bunkerBaseY: plinthH - 0.02 * S,
        shaftH,
        shaftBaseY: plinthH + bunkerH - 0.06 * S,
        rShaftBot: 0.62 * S,
        rShaftTop: 0.42 * S,
        yawPivotY,
        rSlew: 0.56 * S,
        ringLocalY: 0.38 * S,
        pitchLocalY: 0.64 * S,
        rCrystal: 0.24 * S,
        crystalH: 0.72 * S,
        rOuterRing: 0.62 * S,
        muzzleLocalZ: 0.78 * S,
        crownTopLocalY: 1.38 * S
    });

    const matStone = makeMat('mat_prism_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04
    });
    const matArmor = makeMat('mat_prism_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFaction = makeMat('mat_prism_faction', 'cloth_accent', {
        color: pal.faction, roughness: 0.40, metalness: 0.18, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_prism_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_prism_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotorMetal = makeMat('mat_prism_rotor', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_prism_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_prism_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.2, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_prism_armor) matByName.mat_prism_armor.color.set(p.armor);
        if (matByName.mat_prism_faction) matByName.mat_prism_faction.color.set(p.faction);
        if (matByName.mat_prism_trim) matByName.mat_prism_trim.color.set(p.trim);
        if (matByName.mat_prism_stone) matByName.mat_prism_stone.color.set(p.stone);
        if (matByName.mat_prism_brass) matByName.mat_prism_brass.color.set(p.brass);
        if (matByName.mat_prism_glass) matByName.mat_prism_glass.color.set(p.glass);
        if (matByName.mat_prism_core_glow) {
            matByName.mat_prism_core_glow.color.set(g);
            setDayEmissive(matByName.mat_prism_core_glow, g, 0.35);
            setNightEmissive(matByName.mat_prism_core_glow, g, 1.55);
        }
    });

    // 1. Octagonal Reinforced Foundation Plinth & Outrigger Footings
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.42],
        [L.rPlinth * 0.94, L.plinthH * 0.56],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('prism_base_plinth', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.78, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.78, L.plinthH + 0.07 * S],
        [L.rPlinth * 0.73, L.plinthH + 0.11 * S],
        [0, L.plinthH + 0.11 * S]
    ], 8);
    const baseCollar = makeMesh('prism_base_collar', collarGeo, matTrim);
    baseCollar.rotation.y = Math.PI / 8;
    animGroup.add(baseCollar);
    collarGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.42 * S, 0.03 * S, 2, 2.45, 0.86));
    const boltGeo = makeRoundedBox(0.06 * S, 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const rFoot = L.rPlinth * 0.66;
        const fx = Math.sin(ang) * rFoot;
        const fz = Math.cos(ang) * rFoot;
        const foot = makeMesh(`prism_outrigger_${i + 1}`, padGeo, matTrim);
        foot.position.set(fx, L.plinthH + 0.10 * S, fz);
        foot.rotation.y = ang;
        animGroup.add(foot);
        const bolt = makeMesh(`prism_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.sin(ang) * (rFoot + 0.10 * S), L.plinthH + 0.23 * S, Math.cos(ang) * (rFoot + 0.10 * S));
        animGroup.add(bolt);
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Armored Base Bunker, Recessed Hatch, Decals & Back-3/4 Cooling Stack
    const bunkerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.08 * S, 2, 2.45, 0.90));
    const bunkerMesh = markNamedPart(makeMesh('prism_base_bunker', bunkerGeo, matArmor));
    bunkerMesh.position.set(0, L.bunkerBaseY + L.bunkerH * 0.5, 0);
    animGroup.add(bunkerMesh);
    bunkerGeo.dispose();

    const factionBand = makeMesh('prism_faction_band', makeRoundedBox(L.bunkerW * 0.94, 0.16 * S, L.bunkerD * 0.94, 0.03 * S, 2, 2.5), matFaction);
    factionBand.position.set(0, L.bunkerBaseY + L.bunkerH - 0.10 * S, 0);
    animGroup.add(factionBand);

    const hatchMesh = markNamedPart(makeMesh('prism_front_hatch', makeRecessedPanel(0.76 * S, 0.62 * S, 0.18 * S, 0.08 * S, 0.09 * S, 0.018 * S), matTrim));
    mountOnBounds(hatchMesh, bunkerMesh, '+z', 0.02 * S, [0, -0.06 * S, 0], animGroup);

    const matStencil = makeCanvasDecal('mat_prism_front_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.faction;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.62);
        ctx2d.lineTo(w * 0.28, h * 0.62);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PRISM-04', w * 0.5, h * 0.84, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('prism_hatch_emblem', hatchMesh, matStencil, [0.50 * S, 0.40 * S], { face: '+z', insideRecess: true, recessDepth: 0.09 * S, surfaceOffset: 0.005 * S, parent: animGroup });

    // Rear (-Z) High-Voltage Junction Box & Heatsink Louvres (Back-3/4 Polish)
    const rearBox = markNamedPart(makeMesh('prism_rear_junction', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.58 * S, 0.28 * S, 0.04 * S, 2, 2.5)), matTrim));
    mountOnBounds(rearBox, bunkerMesh, '-z', 0.03 * S, [0, -0.05 * S, 0], animGroup);
    const finGeo = makeRoundedBox(0.66 * S, 0.036 * S, 0.08 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`prism_rear_fin_${f + 1}`, finGeo, matBrass);
        fin.position.set(0, L.bunkerBaseY + 0.24 * S + f * 0.11 * S, -(L.bunkerD * 0.5 + 0.24 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 3. Asymmetric Static Ancillaries (Strictly Below yawPivotY - 0.10*S for 360 deg Sweep Safety)
    // Left (+X): High-Voltage Capacitor Pod + Insulator Coils + Circular Pressure/Voltage Gauge
    const capPod = markNamedPart(makeMesh('prism_capacitor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.66 * S, 0.56 * S, 0.05 * S, 2, 2.45)), matTrim));
    capPod.position.set(L.bunkerW * 0.5 + 0.16 * S, L.bunkerBaseY + 0.36 * S, 0.08 * S);
    animGroup.add(capPod);

    const coilGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.06 * S], [0.065 * S, 0.09 * S],
        [0.095 * S, 0.12 * S], [0.065 * S, 0.15 * S], [0.095 * S, 0.18 * S],
        [0.055 * S, 0.23 * S], [0, 0.23 * S]
    ], 12);
    for (const dz of [-0.14 * S, 0.14 * S]) {
        const coil = makeMesh(`prism_insulator_coil_${dz > 0 ? 'f' : 'b'}`, coilGeo, matBrass);
        coil.position.set(L.bunkerW * 0.5 + 0.16 * S, L.bunkerBaseY + 0.68 * S, 0.08 * S + dz);
        animGroup.add(coil);
    }
    coilGeo.dispose();

    const dialCapGeo = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.12 * S, 0.04 * S], [0.10 * S, 0.05 * S], [0, 0.05 * S]], 16);
    const dialCap = makeMesh('prism_voltage_dial_housing', dialCapGeo, matBrass);
    dialCap.rotation.z = -Math.PI * 0.5;
    dialCap.position.set(L.bunkerW * 0.5 + 0.36 * S, L.bunkerBaseY + 0.44 * S, 0.08 * S);
    animGroup.add(dialCap);
    dialCapGeo.dispose();

    const matDial = makeCanvasDecal('mat_prism_voltage_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.26); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('KV', w * 0.5, h * 0.76, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('prism_voltage_dial_face', dialCap, matDial, [0.17 * S, 0.17 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Right (-X): Asymmetric Low-Profile Uplink Relay Console & Short Stub Antenna (Below yawPivotY)
    const relayBox = markNamedPart(makeMesh('prism_relay_console', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.50 * S, 0.44 * S, 0.04 * S, 2, 2.5)), matArmor));
    relayBox.position.set(-(L.bunkerW * 0.5 + 0.12 * S), L.bunkerBaseY + 0.30 * S, -0.10 * S);
    animGroup.add(relayBox);
    const antTopY = Math.min(L.yawPivotY - 0.16 * S, L.bunkerBaseY + 1.15 * S);
    makeStrutBetween('prism_relay_mast', [-(L.bunkerW * 0.5 + 0.14 * S), L.bunkerBaseY + 0.52 * S, -0.10 * S], [-(L.bunkerW * 0.5 + 0.14 * S), antTopY, -0.10 * S], [0.026 * S, 0.014 * S], matTrim, { parent: animGroup, embed: 0.02 * S });
    const relayTip = makeMesh('prism_relay_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    relayTip.position.set(-(L.bunkerW * 0.5 + 0.14 * S), antTopY + 0.02 * S, -0.10 * S);
    animGroup.add(relayTip);

    // 4. Tapered Central Armored Pylon Shaft, Vertical Power Channels & Optional Capacitor Wings
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBot, 0],
        [L.rShaftBot * 0.96, L.shaftH * 0.16],
        [L.rShaftBot * 0.84, L.shaftH * 0.52],
        [L.rShaftTop * 1.06, L.shaftH * 0.86],
        [L.rShaftTop, L.shaftH],
        [0, L.shaftH]
    ], 8));
    const shaftMesh = markNamedPart(makeMesh('prism_central_shaft', shaftGeo, matArmor));
    shaftMesh.position.set(0, L.shaftBaseY, 0);
    shaftMesh.rotation.y = Math.PI / 8;
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Stepped Armor Rib Collars on Shaft
    for (const [ri, frac] of [0.28, 0.62, 0.90].entries()) {
        const rCollar = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * frac + 0.055 * S;
        const ringGeo = makeLatheProfile([
            [0, -0.055 * S], [rCollar, -0.055 * S], [rCollar + 0.02 * S, 0], [rCollar, 0.055 * S], [0, 0.055 * S]
        ], 8);
        const ringMesh = makeMesh(`prism_shaft_collar_${ri + 1}`, ringGeo, ri === 1 ? matFaction : matTrim);
        ringMesh.position.set(0, L.shaftBaseY + L.shaftH * frac, 0);
        ringMesh.rotation.y = Math.PI / 8;
        animGroup.add(ringMesh);
        ringGeo.dispose();
    }

    // 4 Vertical Glowing Conduit Strips + Copper Feed Pipes
    const stripGeo = makeRoundedBox(0.055 * S, L.shaftH * 0.78, 0.045 * S, 0.012 * S, 1, 2.6);
    const tiltRad = Math.atan2(L.rShaftBot - L.rShaftTop, L.shaftH);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const rMid = (L.rShaftBot + L.rShaftTop) * 0.5 - 0.02 * S;
        const strip = makeMesh(`prism_conduit_strip_${i + 1}`, stripGeo, matGlow, false);
        strip.position.set(Math.sin(ang) * rMid, L.shaftBaseY + L.shaftH * 0.48, Math.cos(ang) * rMid);
        strip.rotation.y = ang;
        strip.rotateX(-tiltRad);
        animGroup.add(strip);
    }
    stripGeo.dispose();

    for (const sx of [-1, 1]) {
        const pipeGeo = makeTaperedTube([
            [sx * 0.34 * S, L.bunkerBaseY + L.bunkerH * 0.72, -L.bunkerD * 0.46],
            [sx * 0.36 * S, L.shaftBaseY + L.shaftH * 0.25, -(L.rShaftBot + 0.14 * S)],
            [sx * 0.26 * S, L.shaftBaseY + L.shaftH * 0.78, -(L.rShaftTop + 0.06 * S)]
        ], [0.042 * S, 0.036 * S, 0.032 * S], 12, 8);
        animGroup.add(makeMesh(`prism_rear_feed_pipe_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matBrass));
        pipeGeo.dispose();
    }

    // Structure Knob: Optional Armored Capacitor Stabilizer Wings (Strictly Below yawPivotY)
    if (L.hasCapacitorWings) {
        const finPts = [
            [0, 0],
            [0.44 * S, 0.06 * S],
            [0.34 * S, L.shaftH * 0.62],
            [0.10 * S, L.shaftH * 0.78],
            [0, L.shaftH * 0.78]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.11 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.02 * S }));
        for (let i = 0; i < 4; i++) {
            const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
            const rAttach = L.rShaftBot * 0.84;
            const wing = markNamedPart(makeMesh(`prism_capacitor_wing_${i + 1}`, wingGeo, matFaction));
            wing.position.set(Math.sin(ang) * rAttach, L.shaftBaseY + 0.08 * S, Math.cos(ang) * rAttach);
            wing.rotation.y = ang - Math.PI * 0.5;
            animGroup.add(wing);
            makeStrutBetween(
                `prism_wing_strut_${i + 1}`,
                [Math.sin(ang) * (rAttach + 0.26 * S), L.shaftBaseY + 0.12 * S, Math.cos(ang) * (rAttach + 0.26 * S)],
                [Math.sin(ang) * (L.rPlinth * 0.58), L.bunkerBaseY + L.bunkerH - 0.04 * S, Math.cos(ang) * (L.rPlinth * 0.58)],
                0.028 * S, matBrass, { parent: animGroup, embed: 0.025 * S }
            );
        }
        wingGeo.dispose();
    }

    // 5. 360 deg Rotating Prism Turret Head (turret_yaw_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSlew, 0],
        [L.rSlew * 1.04, 0.10 * S],
        [L.rSlew * 0.92, 0.22 * S],
        [L.rSlew * 0.82, 0.26 * S],
        [0, 0.26 * S]
    ], 16));
    turretYawPivot.add(markNamedPart(makeMesh('prism_slew_turntable', slewGeo, matRotorMetal)));
    slewGeo.dispose();

    // Twin Side Armored Trunnion Cheeks Supporting Pitch Cradle
    const cheekPts = [
        [-0.36 * S, 0.18 * S],
        [0.34 * S, 0.18 * S],
        [0.26 * S, 0.78 * S],
        [0.06 * S, 0.90 * S],
        [-0.24 * S, 0.84 * S],
        [-0.38 * S, 0.52 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.03 * S }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`prism_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * 0.44 * S, 0, 0);
        turretYawPivot.add(cheek);
        const accentPlate = makeMesh(`prism_cheek_stripe_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.04 * S, 0.22 * S, 0.38 * S, 0.01 * S, 1, 2.5), matFaction);
        accentPlate.position.set(sgn * 0.52 * S, 0.52 * S, -0.02 * S);
        turretYawPivot.add(accentPlate);
    }
    cheekGeo.dispose();

    // Rear Turret Counterweight & Charge Bar Decal (Back-3/4 Detail)
    const rearCowl = markNamedPart(makeMesh('prism_turret_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.42 * S, 0.34 * S, 0.05 * S, 2, 2.45)), matTrim));
    rearCowl.position.set(0, 0.46 * S, -0.44 * S);
    turretYawPivot.add(rearCowl);

    const matChargeBar = makeCanvasDecal('mat_prism_charge_bar', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121820';
        ctx2d.fillRect(0, 0, w, h);
        for (let b = 0; b < 6; b++) {
            ctx2d.fillStyle = b < 5 ? glowHex : '#384454';
            ctx2d.fillRect(28 + b * 76, 26, 58, h - 52);
        }
    }, { width: 512, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('prism_rear_charge_meter', rearCowl, matChargeBar, [0.46 * S, 0.12 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: turretYawPivot });

    // Top Crown Bridge Arch & Collector Spire (Top-Down Polish)
    const archStrutGeo = makeRoundedBox(0.96 * S, 0.10 * S, 0.16 * S, 0.025 * S, 2, 2.5);
    const crownBridge = makeMesh('prism_crown_bridge', archStrutGeo, matTrim);
    crownBridge.position.set(0, 1.12 * S, -0.04 * S);
    turretYawPivot.add(crownBridge);
    archStrutGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`prism_crown_pillar_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.44 * S, 0.80 * S, -0.04 * S], [sgn * 0.40 * S, 1.12 * S, -0.04 * S], 0.045 * S, matBrass, { parent: turretYawPivot, embed: 0.025 * S });
    }
    const crownCap = markNamedPart(makeMesh('prism_crown_collector', makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.18 * S, 0.08 * S], [0.10 * S, 0.16 * S], [0.03 * S, 0.28 * S], [0, 0.28 * S]
    ], 8), matRotorMetal));
    crownCap.position.set(0, 1.14 * S, -0.04 * S);
    turretYawPivot.add(crownCap);

    // 6. Spinning Focusing Ring Array (ring_outer_pivot -> 1..3 emitterRings)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYawPivot, [0, L.ringLocalY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const vaneGeo = makeRoundedBox(0.08 * S, 0.16 * S, 0.22 * S, 0.016 * S, 1, 2.5);
    for (let r = 0; r < L.emitterRings; r++) {
        const ringY = r * 0.28 * S;
        const rHalo = L.rOuterRing - r * 0.05 * S;
        const haloGeo = new THREE.TorusGeometry(rHalo, 0.036 * S, 8, 20);
        haloGeo.rotateX(Math.PI * 0.5);
        const haloMesh = makeMesh(`prism_focus_ring_${r + 1}`, haloGeo, matRotorMetal);
        haloMesh.position.set(0, ringY, 0);
        ringOuterPivot.add(haloMesh);
        haloGeo.dispose();

        for (let v = 0; v < 4; v++) {
            const vang = v * Math.PI * 0.5 + (r * Math.PI * 0.25);
            const vane = makeMesh(`prism_focus_vane_${r + 1}_${v + 1}`, vaneGeo, matBrass);
            vane.position.set(Math.sin(vang) * (rHalo + 0.04 * S), ringY, Math.cos(vang) * (rHalo + 0.04 * S));
            vane.rotation.y = vang;
            ringOuterPivot.add(vane);
        }
    }
    vaneGeo.dispose();

    // 7. Pitching Prism Emitter Cradle (barrel_pitch_pivot) & Faceted Energy Core (core_pivot)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.pitchLocalY, 0], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 15] }
    }));

    // Forward Emitter Shroud & Focusing Lens Aperture (+Z)
    const emitterNozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.28 * S, 0.16 * S], [0.22 * S, 0.42 * S],
        [0.16 * S, 0.56 * S], [0.12 * S, 0.56 * S], [0.12 * S, 0.34 * S], [0, 0.34 * S]
    ], 12));
    emitterNozzleGeo.rotateX(Math.PI * 0.5);
    const emitterNozzle = markNamedPart(makeMesh('prism_emitter_shroud', emitterNozzleGeo, matTrim));
    emitterNozzle.position.set(0, 0, 0.16 * S);
    barrelPitchPivot.add(emitterNozzle);
    emitterNozzleGeo.dispose();

    const lensGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.11 * S, 0.05 * S], [0.04 * S, 0.08 * S], [0, 0.085 * S]], 12);
    lensGeo.rotateX(Math.PI * 0.5);
    const frontLens = makeMesh('prism_front_lens', lensGeo, matGlass, false);
    frontLens.position.set(0, 0, 0.66 * S);
    barrelPitchPivot.add(frontLens);
    lensGeo.dispose();

    const petalGeo = makeRoundedBox(0.06 * S, 0.06 * S, 0.28 * S, 0.012 * S, 1, 2.5);
    for (let p = 0; p < 4; p++) {
        const pang = p * Math.PI * 0.5 + Math.PI * 0.25;
        const petal = makeMesh(`prism_shutter_petal_${p + 1}`, petalGeo, matBrass);
        petal.position.set(Math.cos(pang) * 0.20 * S, Math.sin(pang) * 0.20 * S, 0.54 * S);
        petal.rotation.z = pang;
        barrelPitchPivot.add(petal);
    }
    petalGeo.dispose();

    // Central Luminous Prism Crystal Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.9 }
    }));

    const innerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.crystalH * 0.42],
        [L.rCrystal * 0.68, -L.crystalH * 0.12],
        [L.rCrystal * 0.72, L.crystalH * 0.12],
        [0, L.crystalH * 0.48]
    ], 6)));
    const innerCrystal = markNamedPart(makeMesh('prism_crystal_core', innerCrystalGeo, matGlow, false));
    corePivot.add(innerCrystal);
    innerCrystalGeo.dispose();

    const outerCrystalGeo = makeFaceted(makeLatheProfile([
        [0, -L.crystalH * 0.50],
        [L.rCrystal, -L.crystalH * 0.14],
        [L.rCrystal * 1.04, L.crystalH * 0.14],
        [0, L.crystalH * 0.56]
    ], 6));
    const outerCrystal = markNamedPart(makeMesh('prism_crystal_shell', outerCrystalGeo, matGlass, false));
    corePivot.add(outerCrystal);
    outerCrystalGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.bunkerD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', turretYawPivot, [0, L.crownTopLocalY, -0.04 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthMesh, bunkerMesh], { name: 'col_prism_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_prism_shaft', type: 'capsule', parentNode: animGroup,
        center: [0, L.shaftBaseY + L.shaftH * 0.5, 0],
        radius: L.rShaftBot * 1.05, height: L.shaftH, axis: 'y', layer: 'architecture'
    });
    addAutoCollider(turretYawPivot, { name: 'col_prism_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}