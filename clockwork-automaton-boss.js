// Asset: clockwork_automaton_boss | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: biped_humanoid (hybrid_skinned)
// Features: Dual-layer brass/iron PBR, recessed clockwork furnace hatch, dorsal escapement gear, knee hydraulic pistons

export const meta = {
    id: 'clockwork_automaton_boss',
    name: 'Clockwork Automaton Boss',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.5,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['combat_mech', 'boss_enemy', 'clockwork_mechanism', 'biped_walker'],
    sceneTags: ['steampunk', 'clockwork', 'automaton', 'boss', 'mech', 'brass', 'gear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'imperial_brass',
            options: ['imperial_brass', 'oxidized_copper', 'obsidian_iron']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasShoulderCannons: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Sovereign',
            values: {
                colorway: 'imperial_brass',
                accentColor: '',
                armorBulk: 1.0,
                hasShoulderCannons: true,
                openAmount: 0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Clockwork Enforcer',
            values: {
                colorway: 'imperial_brass',
                accentColor: '',
                armorBulk: 0.85,
                hasShoulderCannons: false,
                openAmount: 0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Siege Colossus',
            values: {
                colorway: 'obsidian_iron',
                accentColor: '#FF3B6B',
                armorBulk: 1.2,
                hasShoulderCannons: true,
                openAmount: 0.3,
                nightMode: false,
                scale: 1.2
            }
        },
        night_or_state: {
            label: 'Overdrive Furnace',
            values: {
                colorway: 'oxidized_copper',
                accentColor: '#00E5FF',
                armorBulk: 1.05,
                hasShoulderCannons: true,
                openAmount: 0.8,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Brawler Automaton',
            values: {
                colorway: 'oxidized_copper',
                accentColor: '#FF9E2C',
                armorBulk: 1.15,
                hasShoulderCannons: false,
                openAmount: 0.4,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'clockwork_winding_key',
        'steampunk_steam_boiler',
        'brass_gear_pedestal',
        'clockwork_sentry_drone'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup, registerJoint,
        buildHumanoidRigTrunk, makeSkinnedLimb, buildVinylMittenHand, makeConformedLimbCuff,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeHelmetShell, makeHelmetVisor,
        makeStrutBetween, buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_brass', 'oxidized_copper', 'obsidian_iron'], 'imperial_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasShoulderCannons = options.hasShoulderCannons !== undefined ? Boolean(options.hasShoulderCannons) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasShoulderCannons, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        imperial_brass: {
            armor: '#C89B4B',
            trim: '#6B2D2C',
            frame: '#343A44',
            chrome: '#D8C7A0',
            copper: '#B86B43',
            rubber: '#2A2D34',
            glow: '#FF9E2C'
        },
        oxidized_copper: {
            armor: '#4E8E7E',
            trim: '#9A5B36',
            frame: '#2D343B',
            chrome: '#C8B08A',
            copper: '#C77746',
            rubber: '#252A30',
            glow: '#00E5FF'
        },
        obsidian_iron: {
            armor: '#434A56',
            trim: '#B8893A',
            frame: '#23272F',
            chrome: '#C4CED8',
            copper: '#8C4D36',
            rubber: '#1C1F26',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const soleH = 0.14 * S;
    const lowerLegLen = 0.56 * S;
    const upperLegLen = 0.52 * S;
    const hipY = soleH + lowerLegLen + upperLegLen;
    const torsoH = 0.96 * S;

    const L = strictLayout({
        S,
        bulk: armorBulk,
        soleH,
        lowerLegLen,
        upperLegLen,
        hipY,
        torsoLocalY: 0.22 * S,
        chestLocalY: 0.44 * S,
        torsoH,
        neckLocalY: torsoH + 0.02 * S,
        headH: 0.72 * S,
        torsoW: 1.12 * S * armorBulk,
        torsoD: 0.78 * S * armorBulk,
        pelvisW: 0.78 * S * armorBulk,
        pelvisH: 0.30 * S,
        pelvisD: 0.56 * S * armorBulk,
        hipHalfW: 0.34 * S * armorBulk,
        shoulderHalfW: 0.70 * S * armorBulk,
        shoulderLocalY: torsoH * 0.76,
        upperArmLen: 0.52 * S,
        lowerArmLen: 0.50 * S,
        rBoiler: 0.24 * S * armorBulk,
        rMainGear: 0.36 * S,
        hasShoulderCannons
    });

    const matArmor = makeMat('mat_clock_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.24,
        metalness: 0.54,
        hdrMetalness: 0.88,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_clock_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.28,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matFrame = makeMat('mat_clock_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.46,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_clock_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matCopper = makeMat('mat_clock_copper', 'secondary_trim', {
        color: pal.copper,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_clock_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
        color: '#9BE0F8',
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matClockDial = makeCanvasDecal('mat_clock_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#F7EBD2';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B2816';
        ctx.lineWidth = w * 0.032;
        ctx.stroke();
        ctx.strokeStyle = '#9E7334';
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
        ctx.fillStyle = '#2A1D12';
        ctx.font = `bold ${Math.round(w * 0.095)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const nx = cx + Math.cos(ang) * rOuter * 0.64;
            const ny = cy + Math.sin(ang) * rOuter * 0.64;
            ctx.fillText(numerals[i], nx, ny, w * 0.18);
        }
        ctx.strokeStyle = '#1E1610';
        ctx.lineCap = 'round';
        ctx.lineWidth = w * 0.026;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rOuter * 0.34, cy - rOuter * 0.32);
        ctx.stroke();
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - rOuter * 0.14, cy - rOuter * 0.52);
        ctx.stroke();
        ctx.fillStyle = '#B88635';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.32, metalness: 0.12 });

    const matCrestDecal = makeCanvasDecal('mat_clock_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#261D18';
        ctx.fillRect(w * 0.08, h * 0.14, w * 0.84, h * 0.72);
        ctx.strokeStyle = '#D9AA52';
        ctx.lineWidth = w * 0.03;
        ctx.strokeRect(w * 0.08, h * 0.14, w * 0.84, h * 0.72);
        ctx.fillStyle = '#F2D086';
        ctx.font = `bold ${Math.round(h * 0.28)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-IV', w * 0.5, h * 0.42, w * 0.72);
        ctx.fillStyle = '#D96A3A';
        ctx.font = `bold ${Math.round(h * 0.16)}px monospace`;
        ctx.fillText('AUTOMATON', w * 0.5, h * 0.68, w * 0.72);
    }, { size: 512, roughness: 0.36, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clock_armor) matByName.mat_clock_armor.color.set(p.armor);
        if (matByName.mat_clock_trim) matByName.mat_clock_trim.color.set(p.trim);
        if (matByName.mat_clock_frame) matByName.mat_clock_frame.color.set(p.frame);
        if (matByName.mat_clock_chrome) matByName.mat_clock_chrome.color.set(p.chrome);
        if (matByName.mat_clock_copper) matByName.mat_clock_copper.color.set(p.copper);
        if (matByName.mat_clock_glow) {
            matByName.mat_clock_glow.color.set(g);
            setDayEmissive(matByName.mat_clock_glow, g, 0.45);
            setNightEmissive(matByName.mat_clock_glow, g, 1.65);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, {
        rigTier: options.rigTier ?? 'lite_11',
        useBones: true
    });

    // ---- Pelvis & Waist Assembly ----
    const pelvisCore = markNamedPart(makeMesh(
        'pelvis_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW, L.pelvisH, L.pelvisD, 0.045 * S, 2, 2.55)),
        matFrame
    ));
    const groinPlate = makeMesh(
        'pelvis_front_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * L.bulk, 0.32 * S, 0.18 * S, 0.032 * S, 2, 2.55, 0.84)),
        matArmor
    );
    groinPlate.position.set(0, -0.04 * S, L.pelvisD * 0.46);
    const rearBustle = makeMesh(
        'pelvis_rear_skirt',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW * 0.88, 0.24 * S, 0.16 * S, 0.03 * S, 2, 2.55)),
        matTrim
    );
    rearBustle.position.set(0, -0.02 * S, -L.pelvisD * 0.46);
    const waistRingGeo = makeLatheProfile([
        [0, 0],
        [0.32 * S * L.bulk, 0],
        [0.36 * S * L.bulk, 0.08 * S],
        [0.32 * S * L.bulk, 0.16 * S],
        [0, 0.16 * S]
    ], 16);
    const waistRing = makeMesh('waist_gear_ring', waistRingGeo, matChrome);
    waistRing.position.set(0, L.pelvisH * 0.46, 0);
    waistRingGeo.dispose();
    trunk.hipsPivot.add(pelvisCore, groinPlate, rearBustle, waistRing);

    // ---- Torso Chassis & Recessed Clockwork Furnace Bay ----
    const torsoCore = markNamedPart(makeMesh(
        'torso_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.055 * S, 2, 2.55, 1.14)),
        matArmor
    ));
    torsoCore.position.set(0, L.torsoH * 0.50, 0);
    trunk.torsoPivot.add(torsoCore);

    const chestBay = makeMesh(
        'chest_furnace_bay',
        makeRecessedPanel(0.58 * S * L.bulk, 0.52 * S, 0.14 * S, 0.055 * S, 0.09 * S, 0.015 * S),
        matFrame
    );
    chestBay.position.set(0, L.torsoH * 0.54, L.torsoD * 0.52);
    trunk.torsoPivot.add(chestBay);

    const furnaceCoreGeo = makeLatheProfile([
        [0, -0.14 * S],
        [0.14 * S, -0.14 * S],
        [0.17 * S, 0],
        [0.14 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 16);
    const furnaceCore = makeMesh('chest_furnace_core', furnaceCoreGeo, matGlow, false);
    furnaceCore.position.set(0, L.torsoH * 0.54, L.torsoD * 0.49);
    furnaceCoreGeo.dispose();

    const innerCogGeo = makeBeveledExtrude(makeCogPoints(10, 0.19 * S, 0.13 * S, 0.46), 0.04 * S, 0.008 * S, { axis: 'z' });
    const innerCog = makeMesh('chest_inner_cog', innerCogGeo, matChrome);
    innerCog.position.set(0, L.torsoH * 0.54, L.torsoD * 0.53);
    innerCogGeo.dispose();

    const furnaceGlass = makeMesh(
        'chest_furnace_glass',
        makeRoundedBox(0.44 * S * L.bulk, 0.38 * S, 0.024 * S, 0.01 * S, 1, 2.4),
        matGlass,
        false
    );
    furnaceGlass.position.set(0, L.torsoH * 0.54, L.torsoD * 0.56);
    trunk.torsoPivot.add(furnaceCore, innerCog, furnaceGlass);

    // ---- Articulated Cockpit / Furnace Hatch (Joint Group 1) ----
    const cockpitPivot = markNamedPart(makeBonePivot(
        'cockpit_pivot',
        trunk.torsoPivot,
        [0, L.torsoH * 0.28, L.torsoD * 0.58],
        { role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 72] }, defaultOpenRatio: openAmount }
    ));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', { rot: [openAmount * 1.12, 0, 0] });
    const hatchDoor = makeMesh(
        'chest_clock_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S * L.bulk, 0.50 * S, 0.075 * S, 0.025 * S, 2, 2.55)),
        matTrim
    );
    hatchDoor.position.set(0, 0.26 * S, 0.03 * S);
    const dialBezelGeo = makeLatheProfile([
        [0, 0],
        [0.21 * S, 0],
        [0.21 * S, 0.035 * S],
        [0.18 * S, 0.045 * S],
        [0, 0.045 * S]
    ], 20);
    dialBezelGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('chest_clock_bezel', dialBezelGeo, matChrome);
    dialBezel.position.set(0, 0.26 * S, 0.055 * S);
    dialBezelGeo.dispose();
    const hatchLatch = makeMesh(
        'chest_hatch_latch',
        makeRoundedBox(0.12 * S, 0.05 * S, 0.04 * S, 0.01 * S, 1, 2.4),
        matArmor
    );
    hatchLatch.position.set(0, 0.49 * S, 0.065 * S);
    cockpitOffset.add(hatchDoor, dialBezel, hatchLatch);
    mountSurfaceDecal('chest_clock_face_decal', dialBezel, matClockDial, [0.33 * S, 0.33 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: cockpitOffset
    });

    // ---- Upper Torso Trim, Dorsal Boiler & Hero Asymmetry ----
    const upperY = (yVal) => trunk.toUpperTorsoY(yVal);
    const collarRim = makeMesh(
        'upper_chest_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.78, 0.14 * S, L.torsoD * 0.72, 0.032 * S, 2, 2.55)),
        matTrim
    );
    collarRim.position.set(0, upperY(L.torsoH * 0.94), 0.02 * S);
    trunk.upperTorsoHost.add(collarRim);

    const boilerGeo = makeLatheProfile([
        [0, -0.34 * S],
        [L.rBoiler * 0.85, -0.34 * S],
        [L.rBoiler, -0.26 * S],
        [L.rBoiler, 0.26 * S],
        [L.rBoiler * 0.85, 0.34 * S],
        [0, 0.34 * S]
    ], 18);
    const dorsalBoiler = markNamedPart(makeMesh('dorsal_steam_boiler', boilerGeo, matCopper));
    dorsalBoiler.position.set(0, upperY(L.torsoH * 0.56), -L.torsoD * 0.56);
    boilerGeo.dispose();
    trunk.upperTorsoHost.add(dorsalBoiler);

    for (const yOff of [-0.16 * S, 0.16 * S]) {
        const bandGeo = makeLatheProfile([
            [0, -0.028 * S],
            [L.rBoiler + 0.018 * S, -0.028 * S],
            [L.rBoiler + 0.018 * S, 0.028 * S],
            [0, 0.028 * S]
        ], 18);
        const band = makeMesh(`boiler_band_${yOff > 0 ? 'top' : 'bot'}`, bandGeo, matFrame);
        band.position.set(0, upperY(L.torsoH * 0.56) + yOff, -L.torsoD * 0.56);
        bandGeo.dispose();
        trunk.upperTorsoHost.add(band);
    }

    // Asymmetric right-side brass steam whistle stack (-X)
    const whistleGeo = makeLatheProfile([
        [0, 0],
        [0.055 * S, 0],
        [0.042 * S, 0.14 * S],
        [0.068 * S, 0.34 * S],
        [0.048 * S, 0.38 * S],
        [0, 0.38 * S]
    ], 12);
    const steamWhistle = makeMesh('asym_steam_whistle_r', whistleGeo, matChrome);
    steamWhistle.position.set(-0.26 * S * L.bulk, upperY(L.torsoH * 0.82), -L.torsoD * 0.52);
    steamWhistle.rotation.z = 0.14;
    whistleGeo.dispose();
    trunk.upperTorsoHost.add(steamWhistle);

    // Asymmetric left-side coiled copper pressure manifold (+X)
    const steamPipeGeo = makeTaperedTube([
        [0.24 * S * L.bulk, upperY(L.torsoH * 0.72), -L.torsoD * 0.48],
        [0.44 * S * L.bulk, upperY(L.torsoH * 0.66), -L.torsoD * 0.32],
        [0.48 * S * L.bulk, upperY(L.torsoH * 0.44), -0.02 * S],
        [0.36 * S * L.bulk, upperY(L.torsoH * 0.36), L.torsoD * 0.28]
    ], 0.036 * S, 14, 8);
    const steamPipe = makeMesh('asym_copper_pipe_l', steamPipeGeo, matCopper);
    trunk.upperTorsoHost.add(steamPipe);

    // ---- Dorsal Winding Key & Escapement Gear (Joint Group 2) ----
    const gearBackPivot = markNamedPart(makeBonePivot(
        'gear_back_pivot',
        trunk.upperTorsoHost,
        [0, upperY(L.torsoH * 0.56), -L.torsoD * 0.56 - L.rBoiler - 0.02 * S],
        {
            role: 'rotary_gear',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'z' }
        }
    ));
    const mainCogGeo = makeBeveledExtrude(makeCogPoints(12, L.rMainGear, L.rMainGear * 0.74, 0.48), 0.065 * S, 0.012 * S, { axis: 'z' });
    const mainCog = makeMesh('dorsal_escapement_gear', bakeConvexEdgeHighlight(mainCogGeo), matArmor);
    const keyShaftGeo = makeLatheProfile([
        [0, 0],
        [0.055 * S, 0],
        [0.045 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 12);
    keyShaftGeo.rotateX(-Math.PI * 0.5);
    const keyShaft = makeMesh('winding_key_shaft', keyShaftGeo, matChrome);
    keyShaft.position.set(0, 0, -0.02 * S);
    keyShaftGeo.dispose();
    const keyBowL = makeMesh('winding_key_bow_l', makeRoundedBox(0.24 * S, 0.16 * S, 0.05 * S, 0.04 * S, 2, 2.6), matArmor);
    keyBowL.position.set(0.11 * S, 0, -0.22 * S);
    const keyBowR = makeMesh('winding_key_bow_r', makeRoundedBox(0.24 * S, 0.16 * S, 0.05 * S, 0.04 * S, 2, 2.6), matArmor);
    keyBowR.position.set(-0.11 * S, 0, -0.22 * S);
    gearBackPivot.add(mainCog, keyShaft, keyBowL, keyBowR);

    // ---- Twin Dorsal Steam Thrusters (Joint Group 3) ----
    const thrusterPivots = {};
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const tPivot = markNamedPart(makeBonePivot(
            `thruster_${side}_pivot`,
            trunk.upperTorsoHost,
            [sgn * 0.34 * S * L.bulk, upperY(L.torsoH * 0.38), -L.torsoD * 0.56],
            { role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 20] } }
        ));
        const tOff = makeOffsetGroup(tPivot, `thruster_${side}_offset`, { rot: [0.32, 0, sgn * 0.10] });
        const podHousing = makeMesh(
            `thruster_pod_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.26 * S, 0.20 * S, 0.03 * S, 2, 2.55)),
            matFrame
        );
        const nozzleGeo = makeLatheProfile([
            [0, -0.22 * S],
            [0.095 * S, -0.22 * S],
            [0.068 * S, -0.08 * S],
            [0.075 * S, 0.02 * S],
            [0, 0.02 * S]
        ], 14);
        const nozzle = makeMesh(`thruster_nozzle_${side}`, nozzleGeo, matChrome);
        nozzle.position.set(0, -0.10 * S, 0);
        nozzleGeo.dispose();
        const nozzleCoreGeo = makeLatheProfile([
            [0, -0.21 * S],
            [0.065 * S, -0.21 * S],
            [0.045 * S, -0.10 * S],
            [0, -0.10 * S]
        ], 12);
        const nozzleCore = makeMesh(`thruster_glow_${side}`, nozzleCoreGeo, matGlow, false);
        nozzleCore.position.set(0, -0.10 * S, 0);
        nozzleCoreGeo.dispose();
        tOff.add(podHousing, nozzle, nozzleCore);
        thrusterPivots[side] = tOff;
    }

    // ---- Articulated Heavy Pauldrons (Joint Group 4, Clear of Head) ----
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const pPivot = markNamedPart(makeBonePivot(
            `pauldron_${side}_pivot`,
            trunk.upperTorsoHost,
            [sgn * (L.shoulderHalfW - 0.06 * S), upperY(L.torsoH * 0.86), 0],
            {
                role: 'pauldron_hinge',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [-8, 36] : [-36, 8] }
            }
        ));
        const pShell = makeMesh(
            `pauldron_main_${side}`,
            bakeConvexEdgeHighlight(makeCurvedPatch(0.46 * S * L.bulk, 0.44 * S, 0.065 * S, 1.35, 0.85, { oval: 0.72 })),
            matArmor
        );
        pShell.position.set(sgn * 0.16 * S, 0.02 * S, 0);
        pShell.rotation.y = sgn * Math.PI * 0.5;
        pShell.rotation.z = sgn * -0.24;

        const pTier = makeMesh(
            `pauldron_tier_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * L.bulk, 0.16 * S, 0.40 * S, 0.03 * S, 2, 2.55)),
            matTrim
        );
        pTier.position.set(sgn * 0.16 * S, -0.16 * S, 0);
        pTier.rotation.z = sgn * -0.18;

        const pCrest = makeMesh(
            `pauldron_ridge_${side}`,
            makeRoundedBox(0.08 * S, 0.10 * S, 0.42 * S, 0.02 * S, 2, 2.5),
            matChrome
        );
        pCrest.position.set(sgn * 0.12 * S, 0.15 * S, 0);
        pPivot.add(pShell, pTier, pCrest);

        if (side === 'l') {
            mountSurfaceDecal('pauldron_unit_crest', pTier, matCrestDecal, [0.24 * S, 0.11 * S], {
                face: '+x',
                surfaceOffset: 0.0045,
                conformToSurface: 'auto',
                parent: pPivot
            });
        }
    }

    // ---- Optional Twin Shoulder Steam-Mortar Cannons (Structure Knob) ----
    if (L.hasShoulderCannons) {
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const xBase = sgn * (L.torsoW * 0.46 + 0.06 * S);
            const yBase = upperY(L.torsoH * 0.96);
            makeStrutBetween(
                `cannon_pylon_${side}`,
                [sgn * L.torsoW * 0.34, upperY(L.torsoH * 0.84), -0.14 * S],
                [xBase, yBase + 0.14 * S, -0.12 * S],
                [0.055 * S, 0.048 * S],
                matFrame,
                { parent: trunk.upperTorsoHost }
            );
            const breech = makeMesh(
                `cannon_breech_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.22 * S, 0.42 * S, 0.03 * S, 2, 2.55)),
                matTrim
            );
            breech.position.set(xBase, yBase + 0.18 * S, -0.06 * S);
            const barrelGeo = makeLatheProfile([
                [0, 0],
                [0.068 * S, 0],
                [0.058 * S, 0.46 * S],
                [0.082 * S, 0.52 * S],
                [0.045 * S, 0.52 * S],
                [0, 0.50 * S]
            ], 14);
            barrelGeo.rotateX(Math.PI * 0.5);
            const barrel = makeMesh(`cannon_barrel_${side}`, barrelGeo, matChrome);
            barrel.position.set(xBase, yBase + 0.18 * S, 0.14 * S);
            barrelGeo.dispose();
            const drumGeo = makeLatheProfile([
                [0, -0.08 * S],
                [0.10 * S, -0.08 * S],
                [0.10 * S, 0.08 * S],
                [0, 0.08 * S]
            ], 14);
            drumGeo.rotateZ(Math.PI * 0.5);
            const drum = makeMesh(`cannon_drum_${side}`, drumGeo, matArmor);
            drum.position.set(xBase + sgn * 0.12 * S, yBase + 0.16 * S, -0.10 * S);
            drumGeo.dispose();
            trunk.upperTorsoHost.add(breech, barrel, drum);
        }
    }

    // ---- Neck & Clockwork Boss Head (23% of Total Height) ----
    const neckColGeo = makeLatheProfile([
        [0, -0.06 * S],
        [0.19 * S, -0.06 * S],
        [0.15 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 14);
    const neckCol = makeMesh('neck_column', neckColGeo, matFrame);
    neckCol.position.set(0, upperY(L.torsoH), 0);
    neckColGeo.dispose();
    const neckCogGeo = makeBeveledExtrude(makeCogPoints(10, 0.23 * S, 0.17 * S, 0.45), 0.045 * S, 0.008 * S, { axis: 'y' });
    const neckCog = makeMesh('neck_gear_collar', neckCogGeo, matChrome);
    neckCog.position.set(0, upperY(L.torsoH + 0.02 * S), 0);
    neckCogGeo.dispose();
    trunk.upperTorsoHost.add(neckCol, neckCog);

    const headCenterY = L.headH * 0.46;
    const headCore = makeMesh(
        'head_inner_cranium',
        makeRoundedBox(L.headH * 0.72, L.headH * 0.78, L.headH * 0.74, 0.14 * S, 2, 2.4),
        matFrame
    );
    headCore.position.set(0, headCenterY, 0);

    const helmCfg = {
        style: 'combat_helm',
        chinGuard: false,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 26,
        faceBotElevDeg: -16,
        expand: 1.08,
        crownExpand: 1.12,
        wallThick: 0.036 * S
    };
    const helmShell = markNamedPart(makeMesh(
        'head_brass_helmet',
        bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg)),
        matArmor
    ));
    helmShell.position.set(0, headCenterY, 0);

    const helmVisor = makeMesh(
        'head_glow_visor',
        makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' }),
        matGlow,
        false
    );
    helmVisor.position.set(0, headCenterY, 0);

    const chinPlate = makeMesh(
        'head_chin_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headH * 0.46, L.headH * 0.20, L.headH * 0.26, 0.03 * S, 2, 2.55)),
        matTrim
    );
    chinPlate.position.set(0, headCenterY - L.headH * 0.28, L.headH * 0.34);

    const crownFin = makeMesh(
        'head_crown_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.20 * S, 0.46 * S, 0.022 * S, 2, 2.55, 0.85)),
        matChrome
    );
    crownFin.position.set(0, headCenterY + L.headH * 0.56, -0.02 * S);

    // Asymmetric head focal: left optical monocle pod (+X), right brass steam valve (-X)
    const monocleHousingGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.08 * S],
        [0.075 * S, 0.11 * S],
        [0, 0.11 * S]
    ], 14);
    monocleHousingGeo.rotateX(Math.PI * 0.5);
    const monocleHousing = makeMesh('asym_head_monocle_l', monocleHousingGeo, matChrome);
    monocleHousing.position.set(0.14 * S, headCenterY + 0.04 * S, L.headH * 0.44);
    monocleHousingGeo.dispose();

    const monocleLens = makeMesh(
        'asym_head_monocle_lens',
        makeRoundedBox(0.11 * S, 0.11 * S, 0.025 * S, 0.04 * S, 2, 2.4),
        matGlass,
        false
    );
    monocleLens.position.set(0.14 * S, headCenterY + 0.04 * S, L.headH * 0.54);

    const templeValveGeo = makeLatheProfile([
        [0, 0],
        [0.07 * S, 0],
        [0.07 * S, 0.09 * S],
        [0, 0.09 * S]
    ], 12);
    templeValveGeo.rotateZ(Math.PI * 0.5);
    const templeValve = makeMesh('asym_temple_valve_r', templeValveGeo, matCopper);
    templeValve.position.set(-L.headH * 0.52, headCenterY + 0.04 * S, 0);
    templeValveGeo.dispose();

    trunk.headPivot.add(headCore, helmShell, helmVisor, chinPlate, crownFin, monocleHousing, monocleLens, templeValve);

    // ---- Articulated Skinned Arms & Armored Gauntlets ----
    const armRefs = {};
    const mittenRefs = {};
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const arm = makeSkinnedLimb(`arm_${side}`, matFrame, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.13 * S * L.bulk,
            rJoint: 0.11 * S * L.bulk,
            rEnd: 0.105 * S * L.bulk,
            radialSeg: 12,
            origin: [sgn * L.shoulderHalfW, upperY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 16,
            lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, {
            ...arm.jointSpecs.upper,
            limitsDeg: { x: [-95, 65], y: [-45, 45], z: sgn > 0 ? [-10, 78] : [-78, 10] }
        });
        registerJoint(arm.lowerBone, {
            ...arm.jointSpecs.lower,
            limitsDeg: { x: [-110, 0] }
        });
        markNamedPart(arm.upperBone);
        markNamedPart(arm.lowerBone);

        const bicepCuff = makeMesh(
            `arm_bicep_armor_${side}`,
            bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
                segment: 'upper',
                yStartFrac: 0.14,
                yEndFrac: 0.84,
                clearance: 0.022 * S,
                flareTop: 0.016 * S,
                flareBot: 0.010 * S
            })),
            matArmor
        );
        arm.upperAttachFrame.add(bicepCuff);

        const elbowDrumGeo = makeLatheProfile([
            [0, -0.11 * S],
            [0.125 * S, -0.11 * S],
            [0.125 * S, 0.11 * S],
            [0, 0.11 * S]
        ], 14);
        elbowDrumGeo.rotateZ(Math.PI * 0.5);
        const elbowDrum = makeMesh(`elbow_drum_${side}`, elbowDrumGeo, matChrome);
        elbowDrum.position.set(0, 0, 0);
        elbowDrumGeo.dispose();

        const vambrace = makeMesh(
            `forearm_gauntlet_${side}`,
            bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
                segment: 'lower',
                yStartFrac: 0.10,
                yEndFrac: 0.90,
                clearance: 0.028 * S,
                flareTop: 0.012 * S,
                flareBot: 0.022 * S
            })),
            matArmor
        );
        const wristGearGeo = makeBeveledExtrude(makeCogPoints(8, 0.16 * S, 0.12 * S, 0.45), 0.04 * S, 0.006 * S, { axis: 'y' });
        const wristGear = makeMesh(`wrist_cog_${side}`, wristGearGeo, matTrim);
        wristGear.position.set(0, -L.lowerArmLen * 0.80, 0);
        wristGearGeo.dispose();
        arm.lowerAttachFrame.add(elbowDrum, vambrace, wristGear);

        if (side === 'r') {
            const shieldFlange = makeMesh(
                'asym_forearm_buckler_r',
                bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.34 * S, 0.24 * S, 0.02 * S, 2, 2.55)),
                matTrim
            );
            shieldFlange.position.set(-0.15 * S * L.bulk, -L.lowerArmLen * 0.48, 0.02 * S);
            arm.lowerAttachFrame.add(shieldFlange);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFrame, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S * 1.18,
            isWristPivot: Boolean(handPivot)
        });
        armRefs[side] = arm;
        mittenRefs[side] = mitten;
    }

    // ---- Articulated Skinned Legs, Knee Pistons & Wide Dual-Toe Feet ----
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const leg = makeSkinnedLimb(`leg_${side}`, matFrame, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.155 * S * L.bulk,
            rJoint: 0.13 * S * L.bulk,
            rEnd: 0.125 * S * L.bulk,
            radialSeg: 12,
            isLeg: true,
            origin: [sgn * L.hipHalfW, 0, 0],
            restAngleZDeg: 0,
            lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-48, 36], y: [-20, 20], z: sgn > 0 ? [-8, 28] : [-28, 8] }
        });
        registerJoint(leg.lowerBone, {
            ...leg.jointSpecs.lower,
            limitsDeg: { x: [0, 95] }
        });
        markNamedPart(leg.upperBone);
        markNamedPart(leg.lowerBone);

        const thighArmor = makeMesh(
            `thigh_armor_${side}`,
            bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
                segment: 'upper',
                yStartFrac: 0.10,
                yEndFrac: 0.86,
                clearance: 0.032 * S,
                flareTop: 0.022 * S,
                flareBot: 0.012 * S
            })),
            matArmor
        );
        leg.upperAttachFrame.add(thighArmor);

        const kneeGuard = makeMesh(
            `knee_guard_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * L.bulk, 0.24 * S, 0.16 * S, 0.035 * S, 2, 2.55)),
            matTrim
        );
        kneeGuard.position.set(0, 0.02 * S, 0.13 * S * L.bulk);

        const shinGreave = makeMesh(
            `shin_greave_${side}`,
            bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
                segment: 'lower',
                yStartFrac: 0.12,
                yEndFrac: 0.88,
                clearance: 0.035 * S,
                flareTop: 0.016 * S,
                flareBot: 0.030 * S
            })),
            matArmor
        );
        leg.lowerAttachFrame.add(kneeGuard, shinGreave);

        // Coupled hydraulic knee piston (Gate 0 compliant look_at_pair)
        buildTelescopingPiston(
            `knee_piston_${side}`,
            leg.upperAttachFrame,
            [0, -L.upperLegLen * 0.42, -0.17 * S * L.bulk],
            leg.lowerAttachFrame,
            [0, -L.lowerLegLen * 0.46, -0.17 * S * L.bulk],
            [0.044 * S, 0.026 * S],
            { cylinder: matFrame, rod: matChrome }
        );

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const footHost = footPivot ?? leg.lowerAttachFrame;
        const footBaseY = footPivot ? 0 : leg.endInAttachFrame[1];

        const ankleCollar = makeMesh(
            `ankle_collar_${side}`,
            makeRoundedBox(0.26 * S * L.bulk, 0.10 * S, 0.28 * S, 0.025 * S, 2, 2.5),
            matChrome
        );
        ankleCollar.position.set(0, footBaseY - 0.02 * S, 0.02 * S);

        const footSole = makeMesh(
            `foot_sole_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S * L.bulk, L.soleH, 0.48 * S, 0.03 * S, 2, 2.55)),
            matRubber
        );
        footSole.position.set(0, footBaseY - L.soleH * 0.5, 0.06 * S);

        const toeL = makeMesh(
            `foot_toe_in_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S * L.bulk, L.soleH * 0.78, 0.22 * S, 0.025 * S, 2, 2.55)),
            matArmor
        );
        toeL.position.set(-0.095 * S * L.bulk, footBaseY - L.soleH * 0.58, 0.30 * S);

        const toeR = makeMesh(
            `foot_toe_out_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S * L.bulk, L.soleH * 0.78, 0.22 * S, 0.025 * S, 2, 2.55)),
            matArmor
        );
        toeR.position.set(0.095 * S * L.bulk, footBaseY - L.soleH * 0.58, 0.30 * S);

        const heelSpur = makeMesh(
            `foot_heel_spur_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * L.bulk, L.soleH * 0.72, 0.18 * S, 0.022 * S, 2, 2.55)),
            matFrame
        );
        heelSpur.position.set(0, footBaseY - L.soleH * 0.60, -0.22 * S);

        footHost.add(ankleCollar, footSole, toeL, toeR, heelSpur);
    }

    // ---- Strongly-Bound Hardware Sockets ----
    addSocket('hand_r', mittenRefs.r.host, mittenRefs.r.gripLocalPos, armRefs.r.handSocketForwardRot, {
        accepts: ['weapon_melee', 'weapon_ranged', 'tool'],
        tagRotOffsets: { weapon_ranged: [-Math.PI * 0.5, 0, 0] }
    });
    addSocket('hand_l', mittenRefs.l.host, mittenRefs.l.gripLocalPos, armRefs.l.handSocketForwardRot, {
        accepts: ['shield', 'weapon_melee', 'tool'],
        tagRotOffsets: { shield: [-Math.PI * 0.5, 0, 0] }
    });
    addSocket('head_top', trunk.headPivot, [0, L.headH * 1.06, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.54, headRz: L.headH * 0.54 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, upperY(L.torsoH * 0.56), -L.torsoD * 0.56 - L.rBoiler - 0.10 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: L.bulk, pauldronsTier: 3, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.torsoW * 0.52, upperY(L.torsoH * 1.06), 0.06 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx_l', thrusterPivots.l, [0, -0.34 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', thrusterPivots.r, [0, -0.34 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    // ---- Analytical Physics Colliders ----
    addAutoCollider(trunk.hipsPivot, { name: 'col_automaton_body', type: 'capsule', parentNode: trunk.hipsPivot, layer: 'character' });
    addAutoCollider(trunk.torsoPivot, { name: 'col_automaton_torso', type: 'box', parentNode: trunk.torsoPivot, layer: 'character' });
    addAutoCollider(trunk.headPivot, { name: 'col_automaton_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}