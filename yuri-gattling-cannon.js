// Asset: yuri_gattling_cannon | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (RTS Defense Turret) | Rig: rotary_mechanism
// Iconic multi-barrel rotary defense cannon with octagonal bastion plinth, 360-deg turret & spinning cluster.

export const meta = {
    id: 'yuri_gattling_cannon',
    name: 'Yuri Gattling Cannon',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_gun', 'night_beacon'],
    sceneTags: ['turret', 'gattling', 'cannon', 'rts', 'defense', 'military', 'scifi', 'yuri', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'yuri_violet', options: ['yuri_violet', 'crimson_soviet', 'obsidian_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        barrelLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.2, max: 1.95, step: 0.15 },
        hasArmorShieldAndSensor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Yuri Violet Turret',
            values: { colorway: 'yuri_violet', accentColor: '', barrelCount: 6, barrelLength: 1.55, hasArmorShieldAndSensor: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Barrel Sentry',
            values: { colorway: 'obsidian_stealth', accentColor: '', barrelCount: 4, barrelLength: 1.2, hasArmorShieldAndSensor: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Barrel Bastion',
            values: { colorway: 'yuri_violet', accentColor: '#FF3B6B', barrelCount: 8, barrelLength: 1.95, hasArmorShieldAndSensor: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Spun-Up Night Defense',
            values: { colorway: 'yuri_violet', accentColor: '#00E5FF', barrelCount: 6, barrelLength: 1.7, hasArmorShieldAndSensor: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Crimson Cannon',
            values: { colorway: 'crimson_soviet', accentColor: '#FF9E2C', barrelCount: 6, barrelLength: 1.55, hasArmorShieldAndSensor: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['psychic_sensor_tower', 'rts_power_reactor', 'armored_ammo_bunker', 'laser_prism_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['yuri_violet', 'crimson_soviet', 'obsidian_stealth'], 'yuri_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 4, 8, 6);
    const barrelLength = clamp(options.barrelLength, 1.2, 1.95, 1.55);
    const hasArmorShieldAndSensor = options.hasArmorShieldAndSensor !== undefined ? Boolean(options.hasArmorShieldAndSensor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, barrelLength, hasArmorShieldAndSensor, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        yuri_violet: { armor: '#383F4B', faction: '#6E3B96', concrete: '#4C525C', brass: '#D4A24C', steel: '#B4C0CC', glow: '#00E5FF', heat: '#FF5E2B' },
        crimson_soviet: { armor: '#3D434A', faction: '#A8323B', concrete: '#545962', brass: '#C99A44', steel: '#B8C4D0', glow: '#FF9E2C', heat: '#FF4522' },
        obsidian_stealth: { armor: '#272C35', faction: '#3D5A80', concrete: '#3E444E', brass: '#8D99AE', steel: '#A8B6C4', glow: '#38E8C6', heat: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.yuri_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barrelCount,
        hasArmorShieldAndSensor: hasArmorShieldAndSensor ? 1 : 0,
        rPlinth: 1.48 * S,
        plinthH: 0.28 * S,
        rStep: 1.22 * S,
        stepH: 0.20 * S,
        rPedBot: 0.98 * S,
        rPedTop: 0.78 * S,
        pedestalH: 0.96 * S,
        slewH: 0.16 * S,
        rSlew: 0.72 * S,
        yawY: (0.28 + 0.18 + 0.94 + 0.14) * S,
        turretW: 1.18 * S,
        turretH: 0.72 * S,
        turretD: 1.32 * S,
        trunnionY: 0.42 * S,
        trunnionZ: 0.24 * S,
        receiverW: 0.56 * S,
        receiverH: 0.48 * S,
        receiverD: 0.86 * S,
        recoilStroke: 0.14 * S,
        barrelLen: barrelLength * S,
        rCluster: (0.145 + (barrelCount - 4) * 0.012) * S,
        rBarrel: (0.044 - (barrelCount - 4) * 0.0025) * S,
        rClamp: (0.205 + (barrelCount - 4) * 0.012) * S,
        rAmmoDrum: 0.36 * S,
        turretRoofY: 0.76 * S
    });

    const matConcrete = makeMat('mat_turret_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matFaction = makeMat('mat_turret_faction', 'secondary_trim', {
        color: pal.faction, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_turret_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBarrelRotor = makeMat('mat_gattling_barrel', 'metal_hardware', {
        color: '#46505E', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBrassRotor = makeMat('mat_gattling_clamp', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHeat = makeMat('mat_barrel_heat', 'emissive_core', {
        color: pal.heat, roughness: 0.18, metalness: 0.10, aoAxis: 'radial_z',
        emissive: pal.heat, emissiveIntensity: nightMode ? 1.45 : 0.16,
        dayEmissive: pal.heat, dayEmissiveIntensity: 0.16, nightEmissive: pal.heat, nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.yuri_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_concrete) matByName.mat_turret_concrete.color.set(p.concrete);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_faction) matByName.mat_turret_faction.color.set(p.faction);
        if (matByName.mat_turret_steel) matByName.mat_turret_steel.color.set(p.steel);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_gattling_clamp) matByName.mat_gattling_clamp.color.set(p.brass);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.34);
            setNightEmissive(matByName.mat_turret_glow, g, 1.55);
        }
        if (matByName.mat_barrel_heat) {
            matByName.mat_barrel_heat.color.set(p.heat);
            setDayEmissive(matByName.mat_barrel_heat, p.heat, 0.16);
            setNightEmissive(matByName.mat_barrel_heat, p.heat, 1.45);
        }
    });

    // ---- 1. Reinforced Octagonal Bastion Plinth & Pedestal (Static Base on animGroup) ----
    const octYaw = Math.PI / 8;
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth * 0.94, L.plinthH], [0, L.plinthH]
    ], 8, null, 35));
    const plinthMesh = markNamedPart(makeMesh('bastion_plinth', plinthGeo, matConcrete));
    plinthMesh.rotation.y = octYaw;
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const stepY = L.plinthH - 0.02 * S;
    const stepGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rStep, 0], [L.rStep, L.stepH * 0.75],
        [L.rStep * 0.93, L.stepH], [0, L.stepH]
    ], 8, null, 35));
    const stepMesh = markNamedPart(makeMesh('bastion_step_ring', stepGeo, matArmor));
    stepMesh.position.y = stepY;
    stepMesh.rotation.y = octYaw;
    animGroup.add(stepMesh);
    stepGeo.dispose();

    const pedY = stepY + L.stepH - 0.02 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPedBot, 0], [L.rPedBot * 0.97, L.pedestalH * 0.18],
        [L.rPedTop * 1.03, L.pedestalH * 0.86], [L.rPedTop, L.pedestalH], [0, L.pedestalH]
    ], 8, null, 35));
    const pedestalMesh = markNamedPart(makeMesh('bastion_pedestal', pedGeo, matConcrete));
    pedestalMesh.position.y = pedY;
    pedestalMesh.rotation.y = octYaw;
    animGroup.add(pedestalMesh);
    pedGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rPedTop * 1.07, 0], [L.rPedTop * 1.09, 0.07 * S],
        [L.rPedTop * 1.03, 0.14 * S], [0, 0.14 * S]
    ], 8, null, 35);
    const pedCollar = makeMesh('bastion_faction_collar', collarGeo, matFaction);
    pedCollar.position.y = pedY + L.pedestalH - 0.14 * S;
    pedCollar.rotation.y = octYaw;
    animGroup.add(pedCollar);
    collarGeo.dispose();

    const slewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSlew * 1.06, 0], [L.rSlew * 1.06, L.slewH * 0.55],
        [L.rSlew * 0.96, L.slewH], [0, L.slewH]
    ], 24, null, 40));
    const slewRing = markNamedPart(makeMesh('turret_slew_ring', slewGeo, matSteel));
    slewRing.position.y = pedY + L.pedestalH - 0.02 * S;
    animGroup.add(slewRing);
    slewGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.62 * S, 0.42 * S, 0.03 * S, 2, 2.45, 0.72));
    const boltGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const bx = Math.sin(ang) * (L.rPedBot * 0.88);
        const bz = Math.cos(ang) * (L.rPedBot * 0.88);
        const buttress = makeMesh(`bastion_buttress_${i + 1}`, buttressGeo, matArmor);
        buttress.position.set(bx, stepY + 0.30 * S, bz);
        buttress.rotation.y = ang;
        animGroup.add(buttress);

        const bolt = makeMesh(`bastion_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.sin(ang) * (L.rPlinth * 0.83), L.plinthH + 0.02 * S, Math.cos(ang) * (L.rPlinth * 0.83));
        bolt.rotation.y = ang;
        animGroup.add(bolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    // Recessed front blast hatch mounted proud of tapered pedestal + 512px Yuri tactical insignia decal
    const hatchGeo = makeRecessedPanel(0.58 * S, 0.56 * S, 0.14 * S, 0.065 * S, 0.06 * S, 0.014 * S);
    const frontHatch = markNamedPart(makeMesh('bastion_front_hatch', hatchGeo, matArmor));
    mountOnBounds(frontHatch, pedestalMesh, '+z', 0.015 * S, [0, -0.06 * S, 0], animGroup);
    hatchGeo.dispose();

    const matEmblem = makeCanvasDecal('mat_yuri_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C1F28';
        ctx2d.fillRect(24, 24, w - 48, h - 48);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(36, 36, w - 72, h - 72);
        ctx2d.fillStyle = pal.faction;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 76);
        ctx2d.lineTo(w * 0.80, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.lineTo(w * 0.20, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, 72, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, 28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F2F5F9';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GATTLING MK-II', w * 0.5, h - 56, w - 108);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });
    mountSurfaceDecal('turret_front_emblem', frontHatch, matEmblem, [0.42 * S, 0.42 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup });

    // Hero Asymmetric Ancillaries strictly below yawY - 0.05*S (zero 360-deg turret sweep clip)
    const capX = -0.86 * S, capZ = -0.58 * S;
    const capBox = markNamedPart(makeMesh('power_capacitor_box', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.56 * S, 0.46 * S, 0.035 * S, 2, 2.5)), matArmor));
    capBox.position.set(capX, L.plinthH + 0.26 * S, capZ);
    animGroup.add(capBox);

    const cellGlassGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.34 * S], [0, 0.34 * S]], 12);
    const cellCoreGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.30 * S], [0, 0.30 * S]], 10);
    for (const [ci, dz] of [[-0.10 * S], [0.10 * S]].map((v, idx) => [idx + 1, v[0]])) {
        const core = makeMesh(`power_cell_core_${ci}`, cellCoreGeo, matGlow, false);
        core.position.set(capX, L.plinthH + 0.54 * S, capZ + dz);
        const tube = makeMesh(`power_cell_glass_${ci}`, cellGlassGeo, matGlass, false);
        tube.position.set(capX, L.plinthH + 0.52 * S, capZ + dz);
        animGroup.add(core, tube);
    }
    cellGlassGeo.dispose();
    cellCoreGeo.dispose();

    makeStrutBetween('power_conduit_cable', [capX + 0.16 * S, L.plinthH + 0.42 * S, capZ + 0.10 * S], [-0.46 * S, pedY + 0.34 * S, -0.34 * S], 0.042 * S, matBrass, { parent: animGroup, embed: 0.04 * S });

    const juncX = 0.88 * S, juncZ = -0.52 * S;
    const juncBox = makeMesh('diagnostic_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.44 * S, 0.36 * S, 0.03 * S, 2, 2.5)), matFaction);
    juncBox.position.set(juncX, L.plinthH + 0.20 * S, juncZ);
    animGroup.add(juncBox);

    const dialGeo = makeLatheProfile([[0, -0.025 * S], [0.098 * S, -0.025 * S], [0.098 * S, 0.025 * S], [0, 0.025 * S]], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const gaugeDial = makeMesh('diagnostic_gauge_dial', dialGeo, matBrass);
    gaugeDial.position.set(juncX, L.plinthH + 0.26 * S, juncZ + 0.18 * S);
    animGroup.add(gaugeDial);
    dialGeo.dispose();

    const matVoltGauge = makeCanvasDecal('mat_volt_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });
    mountSurfaceDecal('diagnostic_gauge_face', gaugeDial, matVoltGauge, [0.16 * S, 0.16 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // ---- 2. 360-Deg Rotating Turret Housing (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSlew * 0.96, 0], [L.rSlew * 0.98, 0.10 * S], [L.rSlew * 0.88, 0.14 * S], [0, 0.14 * S]
    ], 16, null, 38));
    const turretDeck = makeMesh('turret_base_deck', deckGeo, matArmor);
    turretDeck.position.y = -0.02 * S;
    turretYawPivot.add(turretDeck);
    deckGeo.dispose();

    const cupolaMesh = markNamedPart(makeMesh('turret_main_cupola', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.82, L.turretH * 0.88, L.turretD * 0.72, 0.09 * S, 2, 2.35, 0.86)), matArmor));
    cupolaMesh.position.set(0, L.turretH * 0.44 + 0.06 * S, -0.22 * S);
    turretYawPivot.add(cupolaMesh);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.turretH * 0.74, L.turretD * 0.76, 0.045 * S, 2, 2.4, 0.88));
    const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.50 * S, 0.48 * S, 0.03 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_armor_cheek_${tag}`, cheekGeo, matFaction);
        cheek.position.set(sgn * (L.turretW * 0.46), L.turretH * 0.42 + 0.05 * S, -0.14 * S);
        turretYawPivot.add(cheek);

        const trun = makeMesh(`turret_trunnion_${tag}`, trunnionGeo, matSteel);
        trun.position.set(sgn * (L.receiverW * 0.5 + 0.10 * S), L.trunnionY - 0.05 * S, L.trunnionZ);
        turretYawPivot.add(trun);
    }
    cheekGeo.dispose();
    trunnionGeo.dispose();

    const topRidge = makeMesh('turret_top_ridge', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.10 * S, 0.74 * S, 0.025 * S, 2, 2.5)), matBrass);
    topRidge.position.set(0, L.turretRoofY - 0.04 * S, -0.24 * S);
    turretYawPivot.add(topRidge);

    // Rear Counterweight Ammo Drum & Cooling Fins (rich back_34 & top_down silhouette)
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.44 * S], [L.rAmmoDrum * 0.92, -0.44 * S], [L.rAmmoDrum, -0.36 * S],
        [L.rAmmoDrum, 0.36 * S], [L.rAmmoDrum * 0.92, 0.44 * S], [0, 0.44 * S]
    ], 16, null, 38));
    drumGeo.rotateZ(Math.PI * 0.5);
    const ammoDrum = markNamedPart(makeMesh('turret_ammo_drum', drumGeo, matFaction));
    ammoDrum.position.set(0, L.turretH * 0.46 + 0.04 * S, -0.78 * S);
    turretYawPivot.add(ammoDrum);
    drumGeo.dispose();

    const finGeo = makeRoundedBox(0.68 * S, 0.045 * S, 0.14 * S, 0.01 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`turret_cooling_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, L.turretH * 0.28 + f * 0.14 * S, -1.08 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    // Rear-Left Status Beacon (localized emissive <= 10% accent rule)
    const beaconBase = makeMesh('turret_beacon_base', makeLatheProfile([[0, 0], [0.08 * S, 0], [0.065 * S, 0.06 * S], [0, 0.06 * S]], 10), matBrass);
    beaconBase.position.set(0.32 * S, L.turretRoofY - 0.06 * S, -0.46 * S);
    const beaconOrb = makeMesh('turret_beacon_orb', new THREE.SphereGeometry(0.068 * S, 10, 8), matGlow, false);
    beaconOrb.position.set(0.32 * S, L.turretRoofY + 0.03 * S, -0.46 * S);
    turretYawPivot.add(beaconBase, beaconOrb);

    // Optional Armored Gun Shield & Psychic Optical Sensor Pod (Structure Knob)
    if (hasArmorShieldAndSensor) {
        const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.52 * S, 0.42 * S, 0.025 * S, 2, 2.45));
        for (const sgn of [-1, 1]) {
            const ear = makeMesh(`turret_shield_wing_${sgn > 0 ? 'l' : 'r'}`, earGeo, matFaction);
            ear.position.set(sgn * (L.turretW * 0.54), L.trunnionY + 0.04 * S, 0.20 * S);
            ear.rotation.y = -sgn * 0.22;
            turretYawPivot.add(ear);
        }
        earGeo.dispose();

        const browShield = markNamedPart(makeMesh('turret_brow_shield', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.94, 0.14 * S, 0.34 * S, 0.03 * S, 2, 2.45)), matBrass));
        browShield.position.set(0, L.turretRoofY - 0.03 * S, 0.24 * S);
        browShield.rotation.x = 0.24;
        turretYawPivot.add(browShield);

        const sensorMast = makeMesh('sensor_mast', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.045 * S, 0.22 * S], [0, 0.22 * S]], 10), matSteel);
        sensorMast.position.set(-0.34 * S, L.turretRoofY - 0.06 * S, -0.18 * S);
        const sensorPod = markNamedPart(makeMesh('psychic_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.32 * S, 0.04 * S, 2, 2.4)), matArmor));
        sensorPod.position.set(-0.34 * S, L.turretRoofY + 0.20 * S, -0.16 * S);
        const sensorLens = makeMesh('psychic_sensor_lens', new THREE.SphereGeometry(0.068 * S, 10, 8), matGlow, false);
        sensorLens.position.set(-0.34 * S, L.turretRoofY + 0.20 * S, -0.01 * S);
        turretYawPivot.add(sensorMast, sensorPod, sensorLens);
    }

    // ---- 3. Elevating Gun Cradle (barrel_pitch_pivot) -> Recoil Slide -> Spinning Gattling Rotor ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionY, L.trunnionZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 12] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [-0.14, 0, 0] });

    const receiverMesh = markNamedPart(makeMesh('gattling_receiver', bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverD, 0.05 * S, 2, 2.45)), matArmor));
    receiverMesh.position.set(0, 0, 0.06 * S);
    barrelPitchOffset.add(receiverMesh);

    const topRail = makeMesh('gattling_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.08 * S, L.receiverD * 0.88, 0.02 * S, 1, 2.5)), matBrass);
    topRail.position.set(0, L.receiverH * 0.5 + 0.03 * S, 0.08 * S);
    barrelPitchOffset.add(topRail);

    const chuteGeo = makeRoundedBox(0.11 * S, 0.22 * S, 0.38 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const chute = makeMesh(`ammo_feed_chute_${sgn > 0 ? 'l' : 'r'}`, chuteGeo, matBrass);
        chute.position.set(sgn * (L.receiverW * 0.5 + 0.03 * S), -0.04 * S, -0.14 * S);
        barrelPitchOffset.add(chute);
    }
    chuteGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, L.receiverD * 0.5 + 0.04 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, 1]
    }));

    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.06 * S], [L.rClamp * 1.18, -0.06 * S], [L.rClamp * 1.14, 0.26 * S],
        [L.rClamp * 1.04, 0.32 * S], [0, 0.32 * S]
    ], 16, null, 38));
    shroudGeo.rotateX(Math.PI * 0.5);
    const barrelShroud = markNamedPart(makeMesh('gattling_barrel_shroud', shroudGeo, matFaction));
    recoilPivot.add(barrelShroud);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', recoilPivot, [0, 0, 0], {
        role: 'gattling_rotor', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spindleGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.048 * S, L.barrelLen * 0.94], [0, L.barrelLen * 0.94]
    ], 10);
    spindleGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('gattling_central_spindle', spindleGeo, matBarrelRotor));
    spindleGeo.dispose();

    const singleBarrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.15, 0], [L.rBarrel * 1.04, L.barrelLen * 0.22],
        [L.rBarrel, L.barrelLen * 0.88], [L.rBarrel * 1.24, L.barrelLen * 0.92],
        [L.rBarrel * 1.24, L.barrelLen], [0, L.barrelLen]
    ], 10, null, 40);
    singleBarrelGeo.rotateX(Math.PI * 0.5);
    for (let b = 0; b < barrelCount; b++) {
        const ang = Math.PI * 0.5 + (b * Math.PI * 2) / barrelCount;
        const barrel = makeMesh(`gattling_barrel_${b + 1}`, singleBarrelGeo, matBarrelRotor);
        barrel.position.set(Math.cos(ang) * L.rCluster, Math.sin(ang) * L.rCluster, 0);
        rotorPivot.add(barrel);
    }
    singleBarrelGeo.dispose();

    // Scalloped barrel clamp collars aligned directly with barrel angles
    const clampPts = [];
    const clampSamples = barrelCount * 6;
    for (let k = 0; k < clampSamples; k++) {
        const a = Math.PI * 0.5 + (k / clampSamples) * Math.PI * 2;
        const lobe = 0.5 + 0.5 * Math.cos((a - Math.PI * 0.5) * barrelCount);
        const rad = L.rClamp * (0.86 + 0.14 * lobe);
        clampPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampPts, 0.075 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    for (const [ci, zFrac] of [[1, 0.34], [2, 0.64], [3, 0.88]]) {
        const clampMesh = makeMesh(`gattling_clamp_${ci}`, clampGeo, matBrassRotor);
        clampMesh.position.z = L.barrelLen * zFrac;
        rotorPivot.add(clampMesh);
    }
    clampGeo.dispose();

    const heatRingGeo = new THREE.TorusGeometry(L.rCluster * 0.96, 0.022 * S, 8, 18);
    const heatRing = makeMesh('gattling_heat_ring', heatRingGeo, matHeat, false);
    heatRing.position.z = L.barrelLen * 0.76;
    rotorPivot.add(heatRing);
    heatRingGeo.dispose();

    const muzzleRingGeo = new THREE.TorusGeometry(L.rClamp * 0.88, 0.024 * S, 8, 18);
    const muzzleRing = makeMesh('gattling_muzzle_collar', muzzleRingGeo, matBarrelRotor);
    muzzleRing.position.z = L.barrelLen * 0.96;
    rotorPivot.add(muzzleRing);
    muzzleRingGeo.dispose();

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYawPivot, [0, L.turretRoofY + 0.04 * S, -0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.06 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinthMesh, pedestalMesh], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([cupolaMesh, ammoDrum], { name: 'col_turret_housing', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([barrelShroud, rotorPivot], { name: 'col_gattling_barrels', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}