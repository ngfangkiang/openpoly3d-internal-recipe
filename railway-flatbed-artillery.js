// Asset: railway_flatbed_artillery | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Dual-Bogie Railcar + Elevated Recoil Turret

export const meta = {
    id: 'railway_flatbed_artillery',
    name: 'Railway Flatbed Artillery',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'recoil_cannon'],
    sceneTags: ['vehicle', 'railway', 'artillery', 'military', 'flatbed', 'turret', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_ordnance', options: ['olive_ordnance', 'iron_dreadnought', 'desert_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flatbedLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.2, step: 0.2 },
        hasBlastShield: { type: 'boolean', group: 'structure', default: true },
        elevationAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Siege Gun',
            values: { colorway: 'olive_ordnance', accentColor: '', flatbedLength: 5.4, hasBlastShield: true, elevationAmount: 0.25, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Desert Car',
            values: { colorway: 'desert_siege', accentColor: '', flatbedLength: 4.8, hasBlastShield: false, elevationAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Iron Dreadnought',
            values: { colorway: 'iron_dreadnought', accentColor: '', flatbedLength: 6.2, hasBlastShield: true, elevationAmount: 0.75, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Rail Battery',
            values: { colorway: 'iron_dreadnought', accentColor: '#FF9E2C', flatbedLength: 5.6, hasBlastShield: true, elevationAmount: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open High-Angle Barrage',
            values: { colorway: 'desert_siege', accentColor: '#00E5FF', flatbedLength: 5.2, hasBlastShield: false, elevationAmount: 1.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['armored_locomotive', 'railway_ammo_wagon', 'heavy_railway_track_straight', 'field_artillery_crew'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, buildElevatedTurret, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_ordnance', 'iron_dreadnought', 'desert_siege'], 'olive_ordnance');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flatbedLength = clamp(options.flatbedLength, 4.8, 6.2, 5.4);
    const hasBlastShield = options.hasBlastShield !== undefined ? Boolean(options.hasBlastShield) : true;
    const elevationAmount = clamp(options.elevationAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, flatbedLength, hasBlastShield, elevationAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_ordnance: {
            armor: '#4B5A43', armorDark: '#333D2E', steel: '#7D8790', darkSteel: '#2B3038',
            wood: '#7A5434', brass: '#D4A24C', stripe: '#E3B341', light: '#FFE4A0', optic: '#00E5FF'
        },
        iron_dreadnought: {
            armor: '#4A525E', armorDark: '#2E343D', steel: '#94A0AD', darkSteel: '#20252C',
            wood: '#63432A', brass: '#C99746', stripe: '#D9483B', light: '#FF9E2C', optic: '#00E5FF'
        },
        desert_siege: {
            armor: '#B69A6B', armorDark: '#8A7149', steel: '#8B877E', darkSteel: '#35312B',
            wood: '#8C6239', brass: '#D9A74A', stripe: '#C93B4B', light: '#FFE09E', optic: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_ordnance;
    const lightHex = resolveHex(accentColor, pal.light);
    const opticHex = resolveHex(accentColor, pal.optic);

    const L = strictLayout({
        S,
        length: flatbedLength * S,
        deckW: 2.28 * S,
        rWheel: 0.34 * S,
        rFlange: 0.378 * S,
        wheelW: 0.14 * S,
        axleY: 0.378 * S,
        trackHalfW: 0.74 * S,
        bogieOffsetZ: flatbedLength * 0.31 * S,
        bogieAxleHalfSpan: 0.58 * S,
        deckBotY: 0.80 * S,
        deckThick: 0.28 * S,
        deckTopY: 1.08 * S,
        turretZ: 0.12 * S,
        barrelLen: 3.15 * S,
        rBarrelBase: 0.145 * S,
        rBarrelTip: 0.095 * S,
        bufferLen: 0.34 * S,
        rBuffer: 0.14 * S,
        elevRad: THREE.MathUtils.degToRad(4 + elevationAmount * 30),
        hasBlastShield
    });

    const matArmor = makeMat('mat_artillery_armor', 'primary_surface', {
        color: pal.armor, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.46, metalness: 0.16,
        hdrMetalness: 0.35, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matArmorDark = makeMat('mat_artillery_armor_dark', 'secondary_trim', {
        color: pal.armorDark, roughness: 0.56, metalness: 0.20, hdrMetalness: 0.42, microKind: 'metal'
    });
    const matDarkSteel = makeMat('mat_artillery_dark_steel', 'secondary_trim', {
        color: pal.darkSteel, roughness: 0.54, metalness: 0.36, hdrMetalness: 0.74, microKind: 'metal'
    });
    const matSteel = makeMat('mat_artillery_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matRailWheel = makeMat('mat_artillery_wheel', 'metal_hardware', {
        color: '#5B636E', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_artillery_hub', 'secondary_trim', {
        color: pal.darkSteel, roughness: 0.44, metalness: 0.40, hdrMetalness: 0.72, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_artillery_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_artillery_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matRubber = makeMat('mat_artillery_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_artillery_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_artillery_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_artillery_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matOptic = makeMat('mat_artillery_optic', 'emissive_core', {
        color: opticHex, roughness: 0.12, metalness: 0.08,
        emissive: opticHex, emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.25,
        nightEmissive: opticHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const decalHazard = makeCanvasDecal('decal_rail_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#20242A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        for (let i = -h; i < w + h; i += 64) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 32, 0);
            ctx.lineTo(i - h + 32, h);
            ctx.lineTo(i - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#14171C';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 128, roughness: 0.62, metalness: 0.08 });

    const decalStencil = makeCanvasDecal('decal_ordnance_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2EAD7';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#F2EAD7';
        ctx.font = 'bold 72px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HV-155', w * 0.5, h * 0.36, w - 64);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(46, h * 0.57, w - 92, 10);
        ctx.fillStyle = '#E8DFC8';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('RAIL BATTERY 04', w * 0.5, h * 0.78, w - 64);
    }, { width: 512, height: 256, roughness: 0.64, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_ordnance;
        const lx = rHex(applied.accentColor, p.light);
        const ox = rHex(applied.accentColor, p.optic);
        if (matByName.mat_artillery_armor) matByName.mat_artillery_armor.color.set(p.armor);
        if (matByName.mat_artillery_armor_dark) matByName.mat_artillery_armor_dark.color.set(p.armorDark);
        if (matByName.mat_artillery_dark_steel) matByName.mat_artillery_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_artillery_steel) matByName.mat_artillery_steel.color.set(p.steel);
        if (matByName.mat_artillery_wood) matByName.mat_artillery_wood.color.set(p.wood);
        if (matByName.mat_artillery_brass) matByName.mat_artillery_brass.color.set(p.brass);
        if (matByName.mat_artillery_light) {
            matByName.mat_artillery_light.color.set(lx);
            setDayEmissive(matByName.mat_artillery_light, lx, 0.28);
            setNightEmissive(matByName.mat_artillery_light, lx, 1.55);
        }
        if (matByName.mat_artillery_optic) {
            matByName.mat_artillery_optic.color.set(ox);
            setDayEmissive(matByName.mat_artillery_optic, ox, 0.25);
            setNightEmissive(matByName.mat_artillery_optic, ox, 1.4);
        }
    });

    // ---- 1. Single-Root Chassis & Flatbed Structure ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const underframeSpine = makeMesh(
        'flatbed_underframe_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.44, 0.24 * S, L.length * 0.94, 0.02 * S, 2, 2.4)),
        matDarkSteel
    );
    underframeSpine.position.set(0, L.deckBotY - 0.06 * S, 0);
    chassisPivot.add(underframeSpine);

    const deckFrame = markNamedPart(makeMesh(
        'flatbed_steel_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.length, 0.024 * S, 2, 2.4)),
        matArmor
    ));
    deckFrame.position.set(0, L.deckBotY + L.deckThick * 0.5, 0);
    chassisPivot.add(deckFrame);

    // Side structural sill channels & tie-down ribs
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideSill = makeMesh(
            `side_sill_${tag}`,
            makeRecessedPanel(0.08 * S, L.deckThick * 0.78, L.length * 0.92, 0.032 * S, 0.035 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matArmorDark
        );
        sideSill.position.set(sgn * (L.deckW * 0.5 + 0.016 * S), L.deckBotY + L.deckThick * 0.5, 0);
        chassisPivot.add(sideSill);

        for (let i = -2; i <= 2; i++) {
            const zRib = i * (L.length * 0.19);
            const stakePocket = makeMesh(
                `stake_pocket_${tag}_${i + 3}`,
                makeRoundedBox(0.065 * S, 0.13 * S, 0.095 * S, 0.010 * S, 2, 2.4),
                matDarkSteel
            );
            stakePocket.position.set(sgn * (L.deckW * 0.5 + 0.048 * S), L.deckBotY + L.deckThick * 0.52, zRib);
            chassisPivot.add(stakePocket);
        }
    }

    // Planked timber deck surface (stepped cleanly above steel deck to prevent Z-fighting)
    const plankCount = 12;
    const plankSpanZ = (L.length - 0.52 * S) / plankCount;
    for (let i = 0; i < plankCount; i++) {
        const zPlank = -L.length * 0.5 + 0.26 * S + (i + 0.5) * plankSpanZ;
        const plank = makeMesh(
            `deck_timber_plank_${i + 1}`,
            makeRoundedBox(L.deckW - 0.18 * S, 0.036 * S, plankSpanZ - 0.022 * S, 0.006 * S, 1, 2.4),
            matWood
        );
        plank.position.set(0, L.deckTopY + 0.012 * S, zPlank);
        plank.rotation.y = (rand() - 0.5) * 0.008;
        chassisPivot.add(plank);
    }

    // ---- 2. Front & Rear Buffer Beams, Buffers, Couplers & Lamps ----
    const bufferPts = [
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.08 * S], [0.058 * S, 0.10 * S],
        [0.058 * S, 0.24 * S], [L.rBuffer, 0.27 * S], [L.rBuffer, L.bufferLen], [0, L.bufferLen]
    ];
    const bufferGeoF = makeLatheProfile(bufferPts, 14);
    bufferGeoF.rotateX(Math.PI * 0.5);
    const bufferGeoR = makeLatheProfile(bufferPts, 14);
    bufferGeoR.rotateX(-Math.PI * 0.5);

    for (const endSgn of [1, -1]) {
        const endTag = endSgn > 0 ? 'f' : 'r';
        const beamZ = endSgn * (L.length * 0.5 + 0.035 * S);
        const beam = makeMesh(
            `buffer_beam_${endTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.96, 0.30 * S, 0.14 * S, 0.016 * S, 2, 2.4)),
            matDarkSteel
        );
        beam.position.set(0, L.deckBotY + 0.09 * S, beamZ);
        chassisPivot.add(beam);

        mountSurfaceDecal(`decal_hazard_${endTag}`, beam, decalHazard, [L.deckW * 0.84, 0.16 * S], {
            face: endSgn > 0 ? '+z' : '-z', surfaceOffset: 0.005, conformToSurface: 'auto'
        });

        // Twin railway buffers
        for (const sgn of [-1, 1]) {
            const bTag = sgn > 0 ? 'l' : 'r';
            const buf = makeMesh(`rail_buffer_${endTag}${bTag}`, endSgn > 0 ? bufferGeoF : bufferGeoR, matSteel);
            buf.position.set(sgn * 0.72 * S, L.deckBotY + 0.09 * S, beamZ + endSgn * 0.05 * S);
            chassisPivot.add(buf);

            // End marker lamps
            const lampHost = makeMesh(
                `end_lamp_housing_${endTag}${bTag}`,
                makeRoundedBox(0.15 * S, 0.15 * S, 0.12 * S, 0.018 * S, 2, 2.4),
                matDarkSteel
            );
            lampHost.position.set(sgn * 0.86 * S, L.deckTopY + 0.095 * S, endSgn * (L.length * 0.5 - 0.12 * S));
            chassisPivot.add(lampHost);

            const lens = makeMesh(
                `end_lamp_lens_${endTag}${bTag}`,
                makeRoundedBox(0.105 * S, 0.105 * S, 0.028 * S, 0.012 * S, 1, 2.6),
                endSgn > 0 ? matLight : matTailLight,
                false
            );
            lens.position.set(sgn * 0.86 * S, L.deckTopY + 0.095 * S, endSgn * (L.length * 0.5 - 0.052 * S));
            chassisPivot.add(lens);
        }

        // Central knuckle coupler
        const couplerShank = makeMesh(
            `coupler_shank_${endTag}`,
            makeRoundedBox(0.15 * S, 0.13 * S, 0.28 * S, 0.016 * S, 2, 2.4),
            matSteel
        );
        couplerShank.position.set(0, L.deckBotY + 0.06 * S, beamZ + endSgn * 0.14 * S);
        const couplerHead = makeMesh(
            `coupler_head_${endTag}`,
            makeRoundedBox(0.24 * S, 0.18 * S, 0.16 * S, 0.022 * S, 2, 2.4),
            matDarkSteel
        );
        couplerHead.position.set(0, L.deckBotY + 0.06 * S, beamZ + endSgn * 0.30 * S);
        chassisPivot.add(couplerShank, couplerHead);
    }
    bufferGeoF.dispose();
    bufferGeoR.dispose();

    // ---- 3. Four Fold-Out Rail Stabilizer Outriggers ----
    const jackGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S], [0.052 * S, 0.06 * S],
        [0.052 * S, 0.38 * S], [0.075 * S, 0.38 * S], [0.075 * S, 0.44 * S], [0, 0.44 * S]
    ], 12);
    for (const [oTag, zOff] of [['f', L.turretZ + 0.92 * S], ['r', L.turretZ - 0.92 * S]]) {
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const outArm = makeMesh(
                `outrigger_arm_${oTag}${sideTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.18 * S, 0.016 * S, 2, 2.4)),
                matArmorDark
            );
            outArm.position.set(sgn * (L.deckW * 0.5 + 0.12 * S), L.deckBotY + 0.08 * S, zOff);
            chassisPivot.add(outArm);

            const jack = makeMesh(`outrigger_jack_${oTag}${sideTag}`, jackGeo, matSteel);
            jack.position.set(sgn * (L.deckW * 0.5 + 0.24 * S), L.deckBotY - 0.24 * S, zOff);
            chassisPivot.add(jack);
        }
    }
    jackGeo.dispose();

    // ---- 4. Dual 2-Axle Heavy Railway Bogies (8 Flanged Rail Wheels) ----
    const wheelPts = [
        [0, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.34],
        [L.rWheel, -L.wheelW * 0.28],
        [L.rWheel, L.wheelW * 0.5],
        [L.rWheel * 0.78, L.wheelW * 0.5],
        [L.rWheel * 0.76, L.wheelW * 0.34],
        [L.rWheel * 0.36, L.wheelW * 0.34],
        [L.rWheel * 0.36, L.wheelW * 0.54],
        [0, L.wheelW * 0.54]
    ];
    const wheelGeoL = makeLatheProfile(wheelPts, 18);
    wheelGeoL.rotateZ(-Math.PI * 0.5); // +Y -> +X outboard, flange on -X inboard
    const wheelGeoR = makeLatheProfile(wheelPts, 18);
    wheelGeoR.rotateZ(Math.PI * 0.5);  // +Y -> -X outboard, flange on +X inboard

    const springGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.095 * S, 0.04 * S], [0.072 * S, 0.07 * S],
        [0.095 * S, 0.11 * S], [0.072 * S, 0.14 * S], [0.095 * S, 0.18 * S],
        [0.072 * S, 0.21 * S], [0.095 * S, 0.25 * S], [0.088 * S, 0.28 * S], [0, 0.28 * S]
    ], 12);

    for (const [bTag, bogieZ] of [['f', L.bogieOffsetZ], ['r', -L.bogieOffsetZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.axleY, bogieZ], {
            role: 'bogie_swivel', axes: ['y'], limitsDeg: { y: [-14, 14] }
        }));

        // Bolster kingpin column embedded into underframe spine
        const kingpin = makeMesh(
            `bogie_kingpin_${bTag}`,
            makeRoundedBox(0.56 * S, L.deckBotY - L.axleY + 0.10 * S, 0.42 * S, 0.025 * S, 2, 2.4),
            matDarkSteel
        );
        kingpin.position.set(0, (L.deckBotY - L.axleY) * 0.5 + 0.03 * S, 0);
        bogiePivot.add(kingpin);

        // Transverse bolster beam connecting sideframes
        const bolster = makeMesh(
            `bogie_bolster_${bTag}`,
            makeRoundedBox(L.trackHalfW * 2 + 0.46 * S, 0.18 * S, 0.34 * S, 0.018 * S, 2, 2.4),
            matDarkSteel
        );
        bolster.position.set(0, 0.12 * S, 0);
        bogiePivot.add(bolster);

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const frameX = sgn * (L.trackHalfW + 0.20 * S);
            const sideFrame = makeMesh(
                `bogie_sideframe_${bTag}${sTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, L.bogieAxleHalfSpan * 2 + 0.54 * S, 0.020 * S, 2, 2.4)),
                matDarkSteel
            );
            sideFrame.position.set(frameX, 0.04 * S, 0);
            bogiePivot.add(sideFrame);

            const coil = makeMesh(`bogie_spring_${bTag}${sTag}`, springGeo, matSteel);
            coil.position.set(frameX, -0.08 * S, 0);
            bogiePivot.add(coil);
        }

        // 2 Axles & 4 Flanged Wheels per Bogie
        for (const [axIdx, axZ] of [['1', L.bogieAxleHalfSpan], ['2', -L.bogieAxleHalfSpan]]) {
            makeStrutBetween(
                `bogie_axle_${bTag}${axIdx}`,
                [-L.trackHalfW - 0.24 * S, 0, axZ],
                [L.trackHalfW + 0.24 * S, 0, axZ],
                0.056 * S,
                matSteel,
                { parent: bogiePivot }
            );

            for (const sgn of [-1, 1]) {
                const sTag = sgn > 0 ? 'l' : 'r';
                const wPivot = mountPivotAtLocal(
                    `wheel_${bTag}${axIdx}${sTag}_pivot`,
                    bogiePivot,
                    [sgn * L.trackHalfW, 0, axZ],
                    { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
                );
                const wMesh = makeMesh(`rail_wheel_${bTag}${axIdx}${sTag}`, sgn > 0 ? wheelGeoL : wheelGeoR, matRailWheel);
                wPivot.add(wMesh);

                const hubCap = makeMesh(
                    `wheel_hub_${bTag}${axIdx}${sTag}`,
                    makeRoundedBox(0.06 * S, 0.14 * S, 0.14 * S, 0.016 * S, 1, 2.4),
                    matWheelHub
                );
                hubCap.position.set(sgn * (L.wheelW * 0.52), 0, 0);
                wPivot.add(hubCap);

                // Axle journal box on outer sideframe
                const journalBox = makeMesh(
                    `journal_box_${bTag}${axIdx}${sTag}`,
                    makeRoundedBox(0.11 * S, 0.20 * S, 0.20 * S, 0.016 * S, 2, 2.4),
                    matArmorDark
                );
                journalBox.position.set(sgn * (L.trackHalfW + 0.26 * S), 0.01 * S, axZ);
                bogiePivot.add(journalBox);
            }
        }
    }
    wheelGeoL.dispose();
    wheelGeoR.dispose();
    springGeo.dispose();

    // ---- 5. Rear Munitions Deck, Shells & Asymmetric Equipment ----
    const rearDeckZ = -L.length * 0.5 + 0.78 * S;
    const ammoLocker = markNamedPart(makeMesh(
        'rear_ammo_locker',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.64 * S, 0.76 * S, 0.022 * S, 2, 2.4)),
        matArmor
    ));
    ammoLocker.position.set(-0.34 * S, L.deckTopY + 0.34 * S, rearDeckZ);
    chassisPivot.add(ammoLocker);

    const lockerDoor = makeMesh(
        'ammo_locker_door',
        makeRecessedPanel(0.96 * S, 0.46 * S, 0.06 * S, 0.028 * S, 0.03 * S, 0.008 * S, { upAxis: '-z' }),
        matArmorDark
    );
    lockerDoor.position.set(-0.34 * S, L.deckTopY + 0.34 * S, rearDeckZ - 0.37 * S);
    chassisPivot.add(lockerDoor);

    mountSurfaceDecal('decal_ammo_stencil', ammoLocker, decalStencil, [0.84 * S, 0.38 * S], {
        face: '+y', surfaceOffset: 0.005, conformToSurface: 'auto'
    });

    // Brass-cased artillery shells in rear ready rack
    const shellGeo = makeLatheProfile([
        [0, 0], [0.066 * S, 0], [0.066 * S, 0.03 * S], [0.058 * S, 0.04 * S],
        [0.058 * S, 0.34 * S], [0.052 * S, 0.42 * S], [0.026 * S, 0.52 * S], [0, 0.56 * S]
    ], 12);
    const shellRack = makeMesh(
        'ready_shell_rack',
        makeRoundedBox(0.58 * S, 0.14 * S, 0.46 * S, 0.014 * S, 2, 2.4),
        matDarkSteel
    );
    shellRack.position.set(0.66 * S, L.deckTopY + 0.08 * S, rearDeckZ + 0.04 * S);
    chassisPivot.add(shellRack);

    for (let sx = 0; sx < 2; sx++) {
        for (let sz = 0; sz < 2; sz++) {
            const shell = makeMesh(`artillery_shell_${sx}_${sz}`, shellGeo, matBrass);
            shell.position.set(0.54 * S + sx * 0.22 * S, L.deckTopY + 0.14 * S, rearDeckZ - 0.06 * S + sz * 0.20 * S);
            chassisPivot.add(shell);
        }
    }
    shellGeo.dispose();

    // Hero Asymmetry 1 (Left Rear +X): Shell-loading jib davit crane
    const davitMast = makeMesh(
        'loading_davit_mast',
        makeRoundedBox(0.11 * S, 1.05 * S, 0.11 * S, 0.016 * S, 2, 2.4),
        matDarkSteel
    );
    davitMast.position.set(0.94 * S, L.deckTopY + 0.52 * S, rearDeckZ - 0.24 * S);
    chassisPivot.add(davitMast);
    makeStrutBetween(
        'loading_davit_boom',
        [0.94 * S, L.deckTopY + 1.00 * S, rearDeckZ - 0.24 * S],
        [0.44 * S, L.deckTopY + 1.18 * S, rearDeckZ + 0.18 * S],
        0.042 * S,
        matSteel,
        { parent: chassisPivot }
    );
    makeStrutBetween(
        'loading_davit_brace',
        [0.94 * S, L.deckTopY + 0.68 * S, rearDeckZ - 0.24 * S],
        [0.64 * S, L.deckTopY + 1.09 * S, rearDeckZ + 0.01 * S],
        0.026 * S,
        matDarkSteel,
        { parent: chassisPivot }
    );

    // Hero Asymmetry 2 (Right Rear -X): Field radio & telemetry box + whip antenna
    const radioBox = makeMesh(
        'field_radio_box',
        makeRoundedBox(0.32 * S, 0.34 * S, 0.28 * S, 0.016 * S, 2, 2.4),
        matArmorDark
    );
    radioBox.position.set(-0.92 * S, L.deckTopY + 0.18 * S, rearDeckZ + 0.38 * S);
    chassisPivot.add(radioBox);
    makeStrutBetween(
        'radio_whip_antenna',
        [-0.98 * S, L.deckTopY + 0.34 * S, rearDeckZ + 0.38 * S],
        [-1.04 * S, L.deckTopY + 1.48 * S, rearDeckZ + 0.28 * S],
        [0.016 * S, 0.007 * S],
        matSteel,
        { parent: chassisPivot }
    );

    // Forward-Left Crew Fire-Control Station (outside turret sweep envelope)
    const crewDeckZ = L.length * 0.5 - 0.66 * S;
    const fcConsole = makeMesh(
        'fire_control_console',
        makeRoundedBox(0.42 * S, 0.58 * S, 0.34 * S, 0.018 * S, 2, 2.4),
        matDarkSteel
    );
    fcConsole.position.set(0.68 * S, L.deckTopY + 0.30 * S, crewDeckZ + 0.16 * S);
    const fcScreen = makeMesh(
        'fire_control_screen',
        makeRoundedBox(0.28 * S, 0.16 * S, 0.024 * S, 0.006 * S, 1, 2.6),
        matOptic,
        false
    );
    fcScreen.position.set(0.68 * S, L.deckTopY + 0.48 * S, crewDeckZ - 0.01 * S);
    const gunnerSeatBase = makeMesh(
        'gunner_seat_base',
        makeRoundedBox(0.36 * S, 0.10 * S, 0.36 * S, 0.018 * S, 2, 2.4),
        matRubber
    );
    gunnerSeatBase.position.set(0.68 * S, L.deckTopY + 0.28 * S, crewDeckZ - 0.26 * S);
    makeStrutBetween(
        'gunner_seat_post',
        [0.68 * S, L.deckTopY + 0.01 * S, crewDeckZ - 0.26 * S],
        [0.68 * S, L.deckTopY + 0.26 * S, crewDeckZ - 0.26 * S],
        0.045 * S,
        matDarkSteel,
        { parent: chassisPivot }
    );
    chassisPivot.add(fcConsole, fcScreen, gunnerSeatBase);

    // ---- 6. Heavy Rotating Artillery Turret & Recoil Cannon ----
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.deckTopY + 0.02 * S,
        turretZ: L.turretZ,
        frontDeckY: L.deckTopY + 0.38 * S,
        barrelOffsetZ: 0.16 * S,
        trunnionHeight: 0.64 * S,
        cradleHalfW: 0.34 * S,
        recoilStroke: 0.44 * S,
        maxDepressDeg: 6
    }, { frame: matDarkSteel, trim: matSteel, armor: matArmor });

    // Bolted azimuth slew gear ring on turntable
    const gearPts = makeCogPoints(24, 0.86 * S, 0.78 * S, 0.5);
    const gearGeo = makeBeveledExtrude(gearPts, 0.10 * S, 0.010 * S, { axis: 'y' });
    const slewGear = makeMesh('turret_azimuth_gear', gearGeo, matSteel);
    slewGear.position.set(0, 0.05 * S, 0);
    turret.turretYaw.add(slewGear);
    gearGeo.dispose();

    // Turret rear crew bustle / counterweight platform
    const bustleDeck = makeMesh(
        'turret_bustle_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.16 * S, 0.72 * S, 0.020 * S, 2, 2.4)),
        matArmorDark
    );
    bustleDeck.position.set(0, 0.10 * S, -0.68 * S);
    turret.turretYaw.add(bustleDeck);

    // Side armored cheek plates + elevation handwheels
    const handwheelGeo = makeLatheProfile([
        [0, -0.02 * S], [0.16 * S, -0.02 * S], [0.16 * S, 0.02 * S],
        [0.12 * S, 0.02 * S], [0.12 * S, 0.008 * S], [0.04 * S, 0.008 * S],
        [0.04 * S, 0.03 * S], [0, 0.03 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekArmor = makeMesh(
            `turret_cheek_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.56 * S, 0.74 * S, 0.016 * S, 2, 2.4)),
            matArmor
        );
        cheekArmor.position.set(sgn * (turret.cradleInnerHalfW + 0.12 * S), 0.42 * S, 0.04 * S);
        turret.turretYaw.add(cheekArmor);

        const hw = makeMesh(`elevation_handwheel_${tag}`, handwheelGeo, matBrass);
        hw.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        hw.position.set(sgn * (turret.cradleInnerHalfW + 0.21 * S), 0.38 * S, -0.18 * S);
        turret.turretYaw.add(hw);
    }
    handwheelGeo.dispose();

    // Fire-control rangefinder optic pod on left cheek (+X)
    const opticHousing = makeMesh(
        'turret_optic_housing',
        makeRoundedBox(0.20 * S, 0.24 * S, 0.30 * S, 0.018 * S, 2, 2.4),
        matDarkSteel
    );
    opticHousing.position.set(turret.cradleInnerHalfW + 0.22 * S, 0.72 * S, 0.18 * S);
    const opticLens = makeMesh(
        'turret_optic_lens',
        makeRoundedBox(0.13 * S, 0.14 * S, 0.03 * S, 0.010 * S, 1, 2.6),
        matGlass,
        false
    );
    opticLens.position.set(turret.cradleInnerHalfW + 0.22 * S, 0.72 * S, 0.33 * S);
    const opticReticle = makeMesh(
        'turret_optic_reticle',
        makeRoundedBox(0.08 * S, 0.04 * S, 0.02 * S, 0.005 * S, 1, 2.6),
        matOptic,
        false
    );
    opticReticle.position.set(turret.cradleInnerHalfW + 0.22 * S, 0.72 * S, 0.312 * S);
    turret.turretYaw.add(opticHousing, opticLens, opticReticle);

    // Optional Armored Blast Shield (Structure Knob: hasBlastShield)
    if (hasBlastShield) {
        const shieldGroup = makeGroup('turret_blast_shield_group');
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = makeMesh(
                `blast_shield_wing_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.96 * S, 0.09 * S, 0.018 * S, 2, 2.4)),
                matArmor
            );
            wing.position.set(sgn * (turret.cradleInnerHalfW + 0.28 * S), 0.56 * S, 0.44 * S);
            wing.rotation.set(-0.22, sgn * 0.30, 0);
            shieldGroup.add(wing);

            if (sgn > 0) {
                mountSurfaceDecal('decal_shield_insignia', wing, decalStencil, [0.36 * S, 0.18 * S], {
                    face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto'
                });
            }

            const sideCanister = makeMesh(
                `shield_ammo_canister_${tag}`,
                makeRoundedBox(0.18 * S, 0.36 * S, 0.24 * S, 0.016 * S, 2, 2.4),
                matArmorDark
            );
            sideCanister.position.set(sgn * (turret.cradleInnerHalfW + 0.38 * S), 0.34 * S, 0.08 * S);
            shieldGroup.add(sideCanister);
        }
        const browPlate = makeMesh(
            'blast_shield_brow',
            bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.18 * S, 0.085 * S, 0.016 * S, 2, 2.4)),
            matArmorDark
        );
        browPlate.position.set(0, 1.06 * S, 0.36 * S);
        browPlate.rotation.x = -0.34;
        shieldGroup.add(browPlate);
        turret.turretYaw.add(shieldGroup);
    }

    // ---- 7. Elevating Cradle, Twin Hydraulic Pistons & Recoiling Cannon Barrel ----
    const barrelOffset = makeOffsetGroup(turret.barrelPitch, 'barrel_pitch_offset', { rot: [-L.elevRad, 0, 0] });
    barrelOffset.add(turret.recoilPivot);

    const cradleW = Math.min(0.56 * S, turret.cradleInnerHalfW * 1.78);
    const recoilCradle = markNamedPart(makeMesh(
        'cannon_recoil_cradle',
        bakeConvexEdgeHighlight(makeRoundedBox(cradleW, 0.36 * S, 1.38 * S, 0.022 * S, 2, 2.4)),
        matArmorDark
    ));
    recoilCradle.position.set(0, 0, 0.24 * S);
    barrelOffset.add(recoilCradle);

    // Breech housing & sliding block
    const breechBlock = makeMesh(
        'cannon_breech_block',
        bakeConvexEdgeHighlight(makeRoundedBox(cradleW * 0.88, 0.38 * S, 0.44 * S, 0.020 * S, 2, 2.4)),
        matSteel
    );
    breechBlock.position.set(0, 0.02 * S, -0.58 * S);
    const breechLever = makeMesh(
        'cannon_breech_lever',
        makeRoundedBox(0.28 * S, 0.055 * S, 0.055 * S, 0.012 * S, 1, 2.4),
        matBrass
    );
    breechLever.position.set(cradleW * 0.50, 0.04 * S, -0.64 * S);
    barrelOffset.add(breechBlock, breechLever);

    // Twin hydro-pneumatic recuperator cylinders above & below cradle
    const recupGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.06 * S], [0.060 * S, 0.08 * S],
        [0.060 * S, 1.18 * S], [0.072 * S, 1.20 * S], [0.072 * S, 1.26 * S], [0, 1.26 * S]
    ], 12);
    recupGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const recup = makeMesh(`recuperator_cyl_${sgn > 0 ? 'l' : 'r'}`, recupGeo, matSteel);
        recup.position.set(sgn * 0.14 * S, -0.22 * S, -0.18 * S);
        barrelOffset.add(recup);
    }
    recupGeo.dispose();

    // Coupled telescoping hydraulic elevation pistons (turretYaw -> barrelOffset)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `elev_piston_${tag}`,
            turret.turretYaw,
            [sgn * (turret.cradleInnerHalfW - 0.06 * S), 0.18 * S, 0.44 * S],
            barrelOffset,
            [sgn * (cradleW * 0.44), -0.14 * S, 0.58 * S],
            [0.042 * S, 0.026 * S],
            { cylinder: matDarkSteel, rod: matSteel },
            { maxStrokeRatio: 1.9 }
        );
    }

    // Stepped Heavy Artillery Barrel + Baffled Muzzle Brake on recoilPivot
    const barrelPts = [
        [0, -0.34 * S],
        [L.rBarrelBase * 1.24, -0.34 * S],
        [L.rBarrelBase * 1.24, 0.36 * S],
        [L.rBarrelBase * 1.06, 0.44 * S],
        [L.rBarrelBase * 1.02, 1.16 * S],
        [L.rBarrelTip * 1.22, 1.24 * S],
        [L.rBarrelTip * 1.12, 2.18 * S],
        [L.rBarrelTip * 1.32, 2.22 * S],
        [L.rBarrelTip * 1.32, 2.34 * S],
        [L.rBarrelTip, 2.38 * S],
        [L.rBarrelTip, L.barrelLen - 0.34 * S],
        [0, L.barrelLen - 0.34 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelPts, 18);
    barrelGeo.rotateX(Math.PI * 0.5);
    const cannonBarrel = markNamedPart(makeMesh('cannon_main_barrel', barrelGeo, matArmor));
    turret.recoilPivot.add(cannonBarrel);
    barrelGeo.dispose();

    // Chunky Baffled Muzzle Brake
    const brakeZ = L.barrelLen - 0.17 * S;
    const muzzleBrake = makeMesh(
        'cannon_muzzle_brake',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.38 * S, 0.024 * S, 2, 2.4)),
        matDarkSteel
    );
    muzzleBrake.position.set(0, 0, brakeZ);
    turret.recoilPivot.add(muzzleBrake);

    for (const sgn of [-1, 1]) {
        const vent = makeMesh(
            `muzzle_vent_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.05 * S, 0.15 * S, 0.26 * S, 0.025 * S, 0.03 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matRubber
        );
        vent.position.set(sgn * 0.15 * S, 0, brakeZ);
        turret.recoilPivot.add(vent);
    }

    const boreRecess = makeMesh(
        'cannon_muzzle_bore',
        makeRoundedBox(0.14 * S, 0.14 * S, 0.04 * S, 0.04 * S, 2, 2.4),
        matRubber
    );
    boreRecess.position.set(0, 0, L.barrelLen + 0.01 * S);
    turret.recoilPivot.add(boreRecess);

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0.68 * S, L.deckTopY + 0.34 * S, crewDeckZ - 0.26 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('cargo_slot_1', chassisPivot, [0.66 * S, L.deckTopY + 0.15 * S, rearDeckZ + 0.04 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider([underframeSpine, deckFrame], { name: 'col_flatbed_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_turret_housing', type: 'box', parentNode: turret.turretYaw,
        center: [0, 0.56 * S, -0.06 * S], halfExtents: [0.84 * S, 0.56 * S, 0.88 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_cannon_barrel', type: 'box', parentNode: barrelOffset,
        center: [0, 0, L.barrelLen * 0.44], halfExtents: [0.22 * S, 0.22 * S, L.barrelLen * 0.54], layer: 'vehicle'
    });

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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.bogieOffsetZ * 2).toFixed(4))
        }
    });
}