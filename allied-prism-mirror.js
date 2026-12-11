// Asset: allied_prism_mirror | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Allied Prism Mirror — Articulated RTS optical defense turret with parabolic reflector dish,
// 360-degree yaw slew ring, pitching mirror cradle, recoiling focal prism core, and asymmetric power bank.

export const meta = {
    id: 'allied_prism_mirror',
    name: 'Allied Prism Mirror',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'energy_emitter', 'night_beacon', 'pipe_ports'],
    sceneTags: ['turret', 'rts', 'prism', 'mirror', 'laser', 'defense', 'allied', 'tower', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_azure', options: ['allied_azure', 'arctic_prism', 'desert_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.4, step: 0.35 },
        mirrorRadius: { type: 'number', group: 'proportion', default: 0.72, min: 0.58, max: 0.88, step: 0.06 },
        hasRelayMirrors: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Azure Prism', values: { colorway: 'allied_azure', accentColor: '', towerHeight: 3.6, mirrorRadius: 0.72, hasRelayMirrors: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Mirror', values: { colorway: 'arctic_prism', accentColor: '', towerHeight: 3.0, mirrorRadius: 0.58, hasRelayMirrors: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Citadel Prism Array', values: { colorway: 'allied_azure', accentColor: '#38F2FF', towerHeight: 4.4, mirrorRadius: 0.88, hasRelayMirrors: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Charged Emitter', values: { colorway: 'allied_azure', accentColor: '#00E5FF', towerHeight: 3.95, mirrorRadius: 0.76, hasRelayMirrors: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Dish Variant', values: { colorway: 'desert_vanguard', accentColor: '#FF9E2C', towerHeight: 3.6, mirrorRadius: 0.82, hasRelayMirrors: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['allied_chrono_beacon', 'allied_power_generator', 'allied_radar_command', 'allied_laser_sentry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_azure', 'arctic_prism', 'desert_vanguard'], 'allied_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.0, 4.4, 3.6);
    const mirrorRadius = clamp(options.mirrorRadius, 0.58, 0.88, 0.72);
    const hasRelayMirrors = options.hasRelayMirrors !== undefined ? Boolean(options.hasRelayMirrors) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, mirrorRadius, hasRelayMirrors, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_azure: { armor: '#2B5EA8', trim: '#DDE5EE', steel: '#3B434F', brass: '#C8A252', concrete: '#6A717B', mirror: '#D8EEFF', glow: '#00E5FF' },
        arctic_prism: { armor: '#D6E2EC', trim: '#4F7AA8', steel: '#3A4552', brass: '#B8C4D0', concrete: '#7D8792', mirror: '#E6F7FF', glow: '#38F2FF' },
        desert_vanguard: { armor: '#B89B6E', trim: '#3D5B78', steel: '#3F4146', brass: '#D4A24C', concrete: '#8A7B64', mirror: '#FFF2DC', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 3.10 * S,
        plinthH: 0.28 * S,
        plinthD: 3.10 * S,
        deckW: 2.34 * S,
        deckH: 0.24 * S,
        deckD: 2.34 * S,
        shaftW: 1.48 * S,
        shaftD: 1.48 * S,
        shaftH: (towerHeight - 1.56) * S,
        shaftBotY: 0.50 * S,
        yawY: (towerHeight - 0.96) * S,
        rSlew: 0.68 * S,
        rMirror: mirrorRadius * S,
        trunnionOffsetY: (mirrorRadius * 1.14 + 0.22) * S,
        yokeHalfW: (mirrorRadius * 0.96 + 0.14) * S,
        focalZ: (mirrorRadius * 0.78 + 0.16) * S,
        recoilStroke: 0.14 * S,
        rCore: mirrorRadius * 0.26 * S,
        rRelay: mirrorRadius * 0.30 * S,
        hasRelayMirrors
    });

    const matConcrete = makeMat('mat_prism_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_prism_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.16, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_prism_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.14, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_prism_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matSlew = makeMat('mat_prism_slew', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matMirror = makeMat('mat_prism_mirror', 'metal_hardware', {
        color: pal.mirror, roughness: 0.10, metalness: 0.58, hdrMetalness: 0.94,
        clearcoat: 0.85, clearcoatRoughness: 0.08, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_prism_rubber', 'secondary_trim', {
        color: '#252A32', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matCrystal = makeMat('mat_prism_crystal', 'glass_clear', {
        color: glowHex, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide, aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_prism_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.9, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_prism_armor) matByName.mat_prism_armor.color.set(p.armor);
        if (matByName.mat_prism_trim) matByName.mat_prism_trim.color.set(p.trim);
        if (matByName.mat_prism_steel) matByName.mat_prism_steel.color.set(p.steel);
        if (matByName.mat_prism_slew) matByName.mat_prism_slew.color.set(p.brass);
        if (matByName.mat_prism_concrete) matByName.mat_prism_concrete.color.set(p.concrete);
        if (matByName.mat_prism_mirror) matByName.mat_prism_mirror.color.set(p.mirror);
        if (matByName.mat_prism_crystal) matByName.mat_prism_crystal.color.set(g);
        if (matByName.mat_prism_core_glow) {
            matByName.mat_prism_core_glow.color.set(g);
            setDayEmissive(matByName.mat_prism_core_glow, g, 0.42);
            setNightEmissive(matByName.mat_prism_core_glow, g, 1.70);
        }
    });

    // ---- 1. Reinforced Plinth & Octagonal Bunker Base ----
    const plinth = markNamedPart(makeMesh('prism_concrete_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deck = markNamedPart(makeMesh('prism_armor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.06 * S, 2, 2.5, 0.93)), matSteel));
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.02 * S, 0);
    animGroup.add(deck);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.52 * S, 0.44 * S, 0.04 * S, 2, 2.5, 0.84));
    const boltGeo = makeRoundedBox(0.08 * S, 0.045 * S, 0.08 * S, 0.014 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const buttress = makeMesh(`prism_corner_buttress_${tag}`, buttressGeo, matArmor);
            buttress.position.set(sx * (L.deckW * 0.44), L.plinthH + 0.24 * S, sz * (L.deckD * 0.44));
            buttress.rotation.y = Math.atan2(sx, sz);
            animGroup.add(buttress);

            const bolt = makeMesh(`prism_anchor_bolt_${tag}`, boltGeo, matSlew);
            bolt.position.set(sx * (L.plinthW * 0.42), L.plinthH + 0.02 * S, sz * (L.plinthD * 0.42));
            animGroup.add(bolt);
        }
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Tapered Armored Tower Shaft & Recessed Service Hatch ----
    const shaft = markNamedPart(makeMesh('prism_tower_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.09 * S, 2, 2.45, 0.88)), matArmor));
    shaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const trimCollarY = L.shaftBotY + L.shaftH * 0.68;
    const collarW = L.shaftW * (1 - 0.12 * 0.68) + 0.10 * S;
    const midCollar = makeMesh('prism_shaft_collar', bakeConvexEdgeHighlight(makeRoundedBox(collarW, 0.16 * S, collarW, 0.04 * S, 2, 2.5)), matTrim);
    midCollar.position.set(0, trimCollarY, 0);
    animGroup.add(midCollar);

    const neckCap = markNamedPart(makeMesh('prism_turret_pedestal_cap', makeLatheProfile([
        [0, 0], [L.rSlew * 1.14, 0], [L.rSlew * 1.14, 0.08 * S], [L.rSlew * 1.04, 0.15 * S], [0, 0.15 * S]
    ], 16), matSteel));
    neckCap.position.set(0, L.yawY - 0.14 * S, 0);
    animGroup.add(neckCap);

    // Front recessed service hatch mounted strictly proud of tapered shaft
    const hatch = markNamedPart(makeMesh('prism_service_hatch', makeRecessedPanel(0.68 * S, 0.78 * S, 0.16 * S, 0.07 * S, 0.07 * S, 0.018 * S), matTrim));
    mountOnBounds(hatch, shaft, '+z', 0.015 * S, [0, -L.shaftH * 0.14, 0], animGroup);

    const matFactionBadge = makeCanvasDecal('mat_prism_faction_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#182436';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.74, h * 0.56);
        ctx2d.lineTo(w * 0.26, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.44);
        ctx2d.lineTo(w * 0.5, h * 0.44);
        ctx2d.lineTo(w * 0.84, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6F4FF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PRISM-04', w * 0.5, h * 0.82, w * 0.76);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.22, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.10 });
    mountSurfaceDecal('prism_hatch_emblem', hatch, matFactionBadge, [0.46 * S, 0.54 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 3. Hero Asymmetric Static Ancillaries (Strictly Below L.yawY - 0.22 * S) ----
    const capBankX = -L.deckW * 0.36;
    const capBankZ = -L.deckD * 0.26;
    const capHousing = markNamedPart(makeMesh('prism_capacitor_bank', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.72 * S, 0.62 * S, 0.05 * S, 2, 2.5)), matSteel));
    capHousing.position.set(capBankX, L.plinthH + L.deckH + 0.34 * S, capBankZ);
    animGroup.add(capHousing);

    const capCellGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.36 * S], [0.08 * S, 0.40 * S], [0, 0.40 * S]], 12);
    for (const dz of [-0.14 * S, 0.14 * S]) {
        const cell = makeMesh(`prism_capacitor_cell_${dz > 0 ? 'f' : 'b'}`, capCellGeo, matSlew);
        cell.position.set(capBankX - 0.04 * S, L.plinthH + L.deckH + 0.68 * S, capBankZ + dz);
        animGroup.add(cell);
    }
    capCellGeo.dispose();

    const conduitPts = [
        [capBankX + 0.22 * S, L.plinthH + L.deckH + 0.52 * S, capBankZ],
        [capBankX + 0.34 * S, L.plinthH + L.deckH + 0.88 * S, capBankZ + 0.10 * S],
        [-L.shaftW * 0.44, L.shaftBotY + L.shaftH * 0.52, -0.06 * S]
    ];
    const hvConduit = makeMesh('prism_hv_conduit', makeTaperedTube(conduitPts, [0.065 * S, 0.06 * S, 0.06 * S], 12, 10), matRubber);
    animGroup.add(hvConduit);

    // Right-front diagnostic terminal console (clamped strictly inside plinth)
    const termX = L.deckW * 0.35;
    const termZ = L.deckD * 0.32;
    const terminal = markNamedPart(makeMesh('prism_telemetry_console', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.62 * S, 0.38 * S, 0.04 * S, 2, 2.5)), matTrim));
    terminal.position.set(termX, L.plinthH + L.deckH + 0.29 * S, termZ);
    animGroup.add(terminal);

    const matDiagDial = makeCanvasDecal('mat_prism_diag_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#E6F4FF';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OPTIC OK', w * 0.5, h * 0.76, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('prism_console_dial', terminal, matDiagDial, [0.28 * S, 0.28 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.08 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear access ladder on lower shaft (back_34 detail, well below yawY)
    const ladderTopY = Math.min(L.yawY - 0.30 * S, L.shaftBotY + L.shaftH * 0.76);
    const ladderBotY = L.plinthH + L.deckH;
    const ladderZ = -(L.shaftD * 0.5 + 0.08 * S);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`prism_ladder_rail_${sx > 0 ? 'l' : 'r'}`, [sx * 0.20 * S, ladderBotY, ladderZ], [sx * 0.20 * S, ladderTopY, ladderZ + 0.06 * S], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    }
    for (let r = 0; r < 4; r++) {
        const frac = (r + 0.5) / 4;
        const ry = ladderBotY + frac * (ladderTopY - ladderBotY);
        const rz = ladderZ + frac * 0.06 * S;
        makeStrutBetween(`prism_ladder_rung_${r + 1}`, [-0.20 * S, ry, rz], [0.20 * S, ry, rz], 0.016 * S, matSlew, { parent: animGroup, embed: 0.015 * S });
    }

    // Power input pipe flange on left base wall
    const portGeo = makeLatheProfile([[0.09 * S, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S], [0.125 * S, 0.045 * S], [0.125 * S, 0.18 * S], [0.09 * S, 0.18 * S]], 14);
    const powerPort = makeMesh('prism_power_port', portGeo, matSteel);
    powerPort.rotation.z = Math.PI * 0.5;
    powerPort.position.set(-L.deckW * 0.5, L.plinthH + L.deckH * 0.5, 0.24 * S);
    animGroup.add(powerPort);
    portGeo.dispose();

    // ---- 4. 360-Degree Turret Yaw Slew Ring & Trunnion Yoke ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(18, L.rSlew, L.rSlew * 0.86, 0.48), 0.11 * S, 0.014 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('prism_slew_ring_gear', slewGearGeo, matSlew));
    slewGear.position.set(0, 0.055 * S, 0);
    turretYaw.add(slewGear);
    slewGearGeo.dispose();

    const turntable = markNamedPart(makeMesh('prism_turret_turntable', bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.08, 0.18 * S, 1.18 * S, 0.05 * S, 2, 2.5)), matArmor));
    turntable.position.set(0, 0.18 * S, -0.04 * S);
    turretYaw.add(turntable);

    // Twin U-shaped trunnion cheeks supporting the pitching mirror cradle
    const cheekH = L.trunnionOffsetY - 0.14 * S;
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, cheekH, 0.56 * S, 0.04 * S, 2, 2.5, 0.82));
    const trunnionHubGeo = makeLatheProfile([[0, -0.08 * S], [0.15 * S, -0.08 * S], [0.15 * S, 0.08 * S], [0, 0.08 * S]], 12);
    trunnionHubGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`prism_yoke_cheek_${side}`, cheekGeo, matTrim));
        cheek.position.set(sx * L.yokeHalfW, 0.22 * S + cheekH * 0.5, 0);
        turretYaw.add(cheek);

        const hub = makeMesh(`prism_trunnion_hub_${side}`, trunnionHubGeo, matSlew);
        hub.position.set(sx * (L.yokeHalfW + 0.06 * S), L.trunnionOffsetY, 0);
        turretYaw.add(hub);
    }
    cheekGeo.dispose();
    trunnionHubGeo.dispose();

    // Rear turret counterweight & radiator pack (strong back_34 silhouette)
    const rearPack = markNamedPart(makeMesh('prism_rear_capacitor_pack', bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 1.48, 0.44 * S, 0.48 * S, 0.05 * S, 2, 2.5)), matSteel));
    rearPack.position.set(0, 0.44 * S, -0.58 * S);
    turretYaw.add(rearPack);

    const finGeo = makeRoundedBox(L.yokeHalfW * 1.26, 0.036 * S, 0.08 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`prism_radiator_fin_${f + 1}`, finGeo, matTrim);
        fin.position.set(0, 0.30 * S + f * 0.095 * S, -0.83 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    // Status beacon on rear-left turret deck
    const beaconBase = makeMesh('prism_beacon_base', makeLatheProfile([[0, 0], [0.08 * S, 0], [0.07 * S, 0.06 * S], [0, 0.06 * S]], 10), matSteel);
    beaconBase.position.set(-L.yokeHalfW * 0.56, 0.65 * S, -0.58 * S);
    const beaconLamp = makeMesh('prism_status_beacon', new THREE.SphereGeometry(0.068 * S, 10, 8), matGlow, false);
    beaconLamp.position.set(-L.yokeHalfW * 0.56, 0.73 * S, -0.58 * S);
    turretYaw.add(beaconBase, beaconLamp);

    // Optional Twin Side Relay Mirror Pods (Structure Knob)
    if (L.hasRelayMirrors) {
        const relayDishGeo = makeLatheProfile([
            [0, -0.09 * S], [L.rRelay * 0.72, -0.08 * S], [L.rRelay, 0.04 * S],
            [L.rRelay * 0.88, 0.06 * S], [L.rRelay * 0.52, -0.01 * S], [0, -0.03 * S]
        ], 14);
        relayDishGeo.rotateX(Math.PI * 0.5);
        const relayCoreGeo = new THREE.OctahedronGeometry(L.rRelay * 0.24, 0);
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const podX = sx * (L.yokeHalfW + 0.34 * S);
            const podY = L.trunnionOffsetY * 0.72;
            const podZ = -0.14 * S;
            makeStrutBetween(`prism_relay_arm_${side}`, [sx * L.yokeHalfW, podY - 0.10 * S, -0.10 * S], [podX, podY, podZ], 0.042 * S, matSteel, { parent: turretYaw, embed: 0.025 * S });
            const relayDish = markNamedPart(makeMesh(`prism_relay_mirror_${side}`, relayDishGeo, matMirror));
            relayDish.position.set(podX, podY, podZ);
            relayDish.rotation.y = sx * 0.26;
            const relayRim = makeMesh(`prism_relay_shroud_${side}`, new THREE.TorusGeometry(L.rRelay * 0.94, 0.032 * S, 8, 16), matArmor);
            relayRim.position.set(podX, podY, podZ + 0.04 * S);
            relayRim.rotation.y = sx * 0.26;
            const relayCore = makeMesh(`prism_relay_emitter_${side}`, relayCoreGeo, matGlow, false);
            relayCore.position.set(podX + sx * 0.03 * S, podY, podZ + 0.10 * S);
            turretYaw.add(relayDish, relayRim, relayCore);
        }
        relayDishGeo.dispose();
        relayCoreGeo.dispose();
    }

    // ---- 5. Pitching Parabolic Mirror Cradle & Optical Spider Struts ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionOffsetY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 15] }
    }));

    const trunnionAxle = makeMesh('prism_trunnion_axle', makeLatheProfile([[0, -L.yokeHalfW], [0.08 * S, -L.yokeHalfW], [0.08 * S, L.yokeHalfW], [0, L.yokeHalfW]], 12), matSteel);
    trunnionAxle.rotation.z = Math.PI * 0.5;
    barrelPitch.add(trunnionAxle);

    // Armored parabolic back housing (watertight lathe oriented +Y -> +Z)
    const dishBackGeo = makeLatheProfile([
        [0, -0.32 * S],
        [L.rMirror * 0.44, -0.30 * S],
        [L.rMirror * 0.86, -0.14 * S],
        [L.rMirror * 1.04, 0.14 * S],
        [L.rMirror * 0.98, 0.20 * S],
        [L.rMirror * 0.86, 0.14 * S],
        [L.rMirror * 0.42, -0.10 * S],
        [0, -0.16 * S]
    ], 24);
    dishBackGeo.rotateX(Math.PI * 0.5);
    const dishHousing = markNamedPart(makeMesh('prism_dish_housing', dishBackGeo, matArmor));
    barrelPitch.add(dishHousing);
    dishBackGeo.dispose();

    // High-gloss concave parabolic reflector face (stepped +0.012*S proud of inner backing)
    const mirrorFaceGeo = makeLatheProfile([
        [0, -0.145 * S],
        [L.rMirror * 0.40, -0.095 * S],
        [L.rMirror * 0.72, 0.015 * S],
        [L.rMirror * 0.94, 0.165 * S],
        [L.rMirror * 0.90, 0.178 * S],
        [L.rMirror * 0.68, 0.032 * S],
        [L.rMirror * 0.36, -0.075 * S],
        [0, -0.125 * S]
    ], 24);
    mirrorFaceGeo.rotateX(Math.PI * 0.5);
    const mirrorFace = markNamedPart(makeMesh('prism_parabolic_mirror', mirrorFaceGeo, matMirror));
    barrelPitch.add(mirrorFace);
    mirrorFaceGeo.dispose();

    // Outer armored bezel ring around parabolic dish
    const bezelGeo = new THREE.TorusGeometry(L.rMirror * 0.99, 0.055 * S, 10, 24);
    const mirrorBezel = markNamedPart(makeMesh('prism_mirror_bezel', bezelGeo, matTrim));
    mirrorBezel.position.set(0, 0, 0.17 * S);
    barrelPitch.add(mirrorBezel);
    bezelGeo.dispose();

    // Rear dish heat-sink cylinder & cooling ribs (back_34 detail)
    const dishHubGeo = makeLatheProfile([[0, -0.46 * S], [L.rMirror * 0.34, -0.46 * S], [L.rMirror * 0.38, -0.30 * S], [0, -0.30 * S]], 14);
    dishHubGeo.rotateX(Math.PI * 0.5);
    barrelPitch.add(makeMesh('prism_dish_rear_hub', dishHubGeo, matSteel));
    dishHubGeo.dispose();

    // 3 precision spider struts bridging parabolic rim to the focal emitter collar
    for (let i = 0; i < 3; i++) {
        const ang = Math.PI * 0.5 + (i * Math.PI * 2) / 3;
        const rimX = Math.cos(ang) * L.rMirror * 0.94;
        const rimY = Math.sin(ang) * L.rMirror * 0.94;
        const tipX = Math.cos(ang) * (L.rCore * 1.18);
        const tipY = Math.sin(ang) * (L.rCore * 1.18);
        makeStrutBetween(`prism_spider_strut_${i + 1}`, [rimX, rimY, 0.16 * S], [tipX, tipY, L.focalZ - 0.04 * S], 0.030 * S, matSteel, { parent: barrelPitch, embed: 0.025 * S });
    }

    // ---- 6. Recoiling Focal Emitter & Spinning Crystalline Prism Core ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, L.focalZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const collarGeo = new THREE.TorusGeometry(L.rCore * 1.24, 0.042 * S, 10, 18);
    const emitterCollar = markNamedPart(makeMesh('prism_emitter_collar', collarGeo, matSlew));
    emitterCollar.position.set(0, 0, -0.04 * S);
    recoilPivot.add(emitterCollar);
    collarGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [L.rCore * 0.86, -0.08 * S], [L.rCore * 1.12, -0.08 * S],
        [L.rCore * 1.04, 0.06 * S], [L.rCore * 0.78, 0.06 * S]
    ], 14);
    nozzleGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(makeMesh('prism_emitter_shroud', nozzleGeo, matSteel));
    nozzleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', recoilPivot, [0, 0, 0.04 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Faceted outer crystal prism + glowing inner emitter core
    const outerPrismRaw = makeLatheProfile([
        [0, -L.rCore * 1.15],
        [L.rCore * 0.88, -L.rCore * 0.18],
        [L.rCore * 0.88, L.rCore * 0.22],
        [0, L.rCore * 1.28]
    ], 6);
    outerPrismRaw.rotateX(Math.PI * 0.5);
    const outerPrismGeo = bakeConvexEdgeHighlight(makeFaceted(outerPrismRaw));
    const outerPrism = markNamedPart(makeMesh('prism_crystal_shell', outerPrismGeo, matCrystal, false));
    corePivot.add(outerPrism);
    outerPrismGeo.dispose();

    const innerCoreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.52, 0));
    const innerCore = markNamedPart(makeMesh('prism_energy_core', innerCoreGeo, matGlow, false));
    corePivot.add(innerCore);
    innerCoreGeo.dispose();

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.rCore * 1.42], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.deckW * 0.5 - 0.16 * S, L.plinthH + L.deckH * 0.5, 0.24 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('roof_mount', turretYaw, [0, 0.68 * S, -0.58 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinth, deck, shaft, capHousing, terminal], { name: 'col_prism_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turntable, rearPack], { name: 'col_prism_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([dishHousing, mirrorBezel, emitterCollar], { name: 'col_prism_mirror', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}