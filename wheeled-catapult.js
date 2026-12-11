// Asset: wheeled_catapult | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Medieval wheeled torsion siege catapult with 4 rolling spoked iron-banded wheels,
// A-frame crossbar, articulated throwing arm, rear ratchet windlass, optional mantlet shield, and asymmetric siege gear.

export const meta = {
    id: 'wheeled_catapult',
    name: 'Wheeled Siege Catapult',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'articulated_weapon', 'siege_engine'],
    sceneTags: ['siege', 'catapult', 'medieval', 'military', 'wheeled', 'artillery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_siege', 'crimson_banner'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameLength: { type: 'number', group: 'proportion', default: 3.4, min: 2.9, max: 3.9, step: 0.25 },
        hasFrontShield: { type: 'boolean', group: 'structure', default: true },
        drawBack: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Siege Ready',
            values: { colorway: 'royal_oak', accentColor: '', frameLength: 3.4, hasFrontShield: true, drawBack: 0.25, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Field Onager',
            values: { colorway: 'iron_siege', accentColor: '', frameLength: 2.9, hasFrontShield: false, drawBack: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Battering Siege',
            values: { colorway: 'crimson_banner', accentColor: '', frameLength: 3.9, hasFrontShield: true, drawBack: 0.75, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Fire Launch',
            values: { colorway: 'iron_siege', accentColor: '#FF9E2C', frameLength: 3.4, hasFrontShield: false, drawBack: 1.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Frame Assault',
            values: { colorway: 'crimson_banner', accentColor: '#FF3B6B', frameLength: 3.65, hasFrontShield: false, drawBack: 0.5, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['siege_battering_ram', 'medieval_ballista_cart', 'castle_gatehouse_tower', 'flaming_pitch_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_siege', 'crimson_banner'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameLength = clamp(options.frameLength, 2.9, 3.9, 3.4);
    const hasFrontShield = options.hasFrontShield !== undefined ? Boolean(options.hasFrontShield) : true;
    const drawBack = clamp(options.drawBack, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, frameLength, hasFrontShield, drawBack, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: {
            woodMain: '#9C6B3F', woodDark: '#6B4423', iron: '#3A414A', brass: '#D4A24C',
            leather: '#5A3A22', rope: '#C9B28A', stone: '#7A828E', banner: '#2F6FD6', glow: '#FF9E2C'
        },
        iron_siege: {
            woodMain: '#765338', woodDark: '#4D3523', iron: '#323842', brass: '#B8924A',
            leather: '#433022', rope: '#B7A484', stone: '#68707A', banner: '#525964', glow: '#FF9E2C'
        },
        crimson_banner: {
            woodMain: '#8C5834', woodDark: '#59341D', iron: '#363C45', brass: '#DEB052',
            leather: '#5C2C22', rope: '#D1BC94', stone: '#7E848E', banner: '#C93B4B', glow: '#FF6B2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        length: frameLength * S,
        rWheel: 0.44 * S,
        wheelW: 0.20 * S,
        rHub: 0.13 * S,
        rAxle: 0.058 * S,
        chassisHalfW: 0.66 * S,
        railW: 0.18 * S,
        railH: 0.22 * S,
        trackHalfW: 0.94 * S,
        frontAxleZ: frameLength * 0.30 * S,
        rearAxleZ: -frameLength * 0.31 * S,
        axleY: 0.44 * S,
        chassisY: 0.59 * S,
        chassisTopY: 0.70 * S,
        crossbarZ: 0.44 * S,
        crossbarY: 1.84 * S,
        torsionZ: 0.24 * S,
        torsionY: 0.63 * S,
        armLen: 2.02 * S,
        rSpoon: 0.23 * S,
        rBoulder: 0.19 * S,
        winchZ: -frameLength * 0.39 * S,
        winchY: 0.88 * S,
        rDrum: 0.11 * S,
        armPitch: (-0.04 - drawBack * 1.02),
        hasFrontShield
    });

    const matWood = makeMat('mat_catapult_wood', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_catapult_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWheelWood = makeMat('mat_catapult_wheel_wood', 'wood_natural', {
        color: pal.woodMain, roughness: 0.75, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x'
    });
    const matIron = makeMat('mat_catapult_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matWheelIron = makeMat('mat_catapult_wheel_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_catapult_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matWheelBrass = makeMat('mat_catapult_wheel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matLeather = makeMat('mat_catapult_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.62, metalness: 0.04, microKind: 'leather'
    });
    const matRope = makeMat('mat_catapult_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matWinchRope = makeMat('mat_catapult_winch_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket', aoAxis: 'radial_x'
    });
    const matStone = makeMat('mat_catapult_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matGlass = makeMat('mat_catapult_glass', 'glass_clear', {
        color: '#D8ECF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matEmissive = makeMat('mat_catapult_fire', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const heraldryDecalMat = makeCanvasDecal('decal_siege_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.banner, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: false
        });
        ctx.strokeStyle = pal.iron;
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.strokeRect(w * 0.04, h * 0.04, w * 0.92, h * 0.92);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('VII SIEGE', w * 0.5, h * 0.88, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_catapult_wood) matByName.mat_catapult_wood.color.set(p.woodMain);
        if (matByName.mat_catapult_wheel_wood) matByName.mat_catapult_wheel_wood.color.set(p.woodMain);
        if (matByName.mat_catapult_wood_dark) matByName.mat_catapult_wood_dark.color.set(p.woodDark);
        if (matByName.mat_catapult_iron) matByName.mat_catapult_iron.color.set(p.iron);
        if (matByName.mat_catapult_wheel_iron) matByName.mat_catapult_wheel_iron.color.set(p.iron);
        if (matByName.mat_catapult_brass) matByName.mat_catapult_brass.color.set(p.brass);
        if (matByName.mat_catapult_wheel_brass) matByName.mat_catapult_wheel_brass.color.set(p.brass);
        if (matByName.mat_catapult_leather) matByName.mat_catapult_leather.color.set(p.leather);
        if (matByName.mat_catapult_fire) {
            matByName.mat_catapult_fire.color.set(gx);
            setDayEmissive(matByName.mat_catapult_fire, gx, 0.28);
            setNightEmissive(matByName.mat_catapult_fire, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Primary Timber Chassis Frame (Twin Side Rails + Crossbeams + Axle Bolsters + Rear Deck)
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.length, 0.024 * S, 2, 2.35));
    const strapBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.022 * S, L.railH + 0.022 * S, 0.085 * S, 0.008 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.018 * S, 7, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_rail_${tag}`, sideRailGeo, matWood);
        rail.position.set(sgn * L.chassisHalfW, L.chassisY, 0);
        chassisPivot.add(markNamedPart(rail));

        for (const [bIdx, zOff] of [-L.length * 0.44, L.torsionZ, L.length * 0.44].entries()) {
            const band = makeMesh(`rail_iron_band_${tag}_${bIdx}`, strapBandGeo, matIron);
            band.position.set(sgn * L.chassisHalfW, L.chassisY, zOff);
            chassisPivot.add(band);

            const rivet = makeMesh(`rail_rivet_${tag}_${bIdx}`, rivetGeo, matBrass);
            rivet.position.set(sgn * (L.chassisHalfW + L.railW * 0.5 + 0.012 * S), L.chassisY + 0.04 * S, zOff);
            chassisPivot.add(rivet);
        }
    }
    sideRailGeo.dispose();
    strapBandGeo.dispose();

    const crossSpan = L.chassisHalfW * 2 + L.railW * 1.18;
    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossSpan, L.railH * 0.88, 0.22 * S, 0.022 * S, 2, 2.35));
    for (const [cName, zPos] of [
        ['crossbeam_front', L.length * 0.44],
        ['crossbeam_torsion_fwd', L.torsionZ + 0.24 * S],
        ['crossbeam_mid', -0.26 * S],
        ['crossbeam_rear', -L.length * 0.44]
    ]) {
        const beam = makeMesh(cName, crossGeo, matWoodDark);
        beam.position.set(0, L.chassisY - 0.01 * S, zPos);
        chassisPivot.add(beam);
    }
    crossGeo.dispose();

    const deckPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisHalfW * 1.84, 0.045 * S, 0.19 * S, 0.008 * S, 1, 2.4));
    for (let i = 0; i < 3; i++) {
        const plank = makeMesh(`rear_deck_plank_${i}`, deckPlankGeo, matWoodDark);
        plank.position.set(0, L.chassisTopY - 0.02 * S, -L.length * 0.20 - i * 0.21 * S);
        plank.rotation.z = (rand() - 0.5) * 0.016;
        chassisPivot.add(plank);
    }
    deckPlankGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.92, 0.16 * S, 0.26 * S, 0.016 * S, 1, 2.4));
    for (const [aTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const bolster = makeMesh(`axle_bolster_${aTag}${side}`, bolsterGeo, matWoodDark);
            bolster.position.set(sgn * L.chassisHalfW, L.axleY + 0.06 * S, zPos);
            chassisPivot.add(bolster);
        }
    }
    bolsterGeo.dispose();

    // Rear iron towing ring & coiled spare rope for back-3/4 polish
    const towBracket = makeMesh('rear_tow_bracket', makeRoundedBox(0.14 * S, 0.12 * S, 0.08 * S, 0.012 * S, 1, 2.5), matIron);
    towBracket.position.set(0, L.chassisY - 0.01 * S, -L.length * 0.5 - 0.01 * S);
    const towRingGeo = new THREE.TorusGeometry(0.075 * S, 0.018 * S, 7, 14);
    const towRing = makeMesh('rear_tow_ring', towRingGeo, matIron);
    towRing.position.set(0, L.chassisY - 0.06 * S, -L.length * 0.5 - 0.05 * S);
    towRing.rotation.x = 0.22;
    chassisPivot.add(towBracket, towRing);
    towRingGeo.dispose();

    const spareCoilGeo = new THREE.TorusGeometry(0.13 * S, 0.036 * S, 7, 16);
    spareCoilGeo.rotateX(Math.PI * 0.5);
    const spareCoil = makeMesh('rear_spare_rope_coil', spareCoilGeo, matRope);
    spareCoil.position.set(-0.34 * S, L.chassisTopY + 0.034 * S, -L.length * 0.24);
    chassisPivot.add(spareCoil);
    spareCoilGeo.dispose();

    // 2. Heavy Timber A-Frame Uprights & Cushioned Crossbar Stopper
    const gussetPts = [
        [-0.22 * S, -0.14 * S], [0.22 * S, -0.14 * S], [0.14 * S, 0.18 * S], [-0.14 * S, 0.18 * S]
    ];
    const apexGussetGeo = makeBeveledExtrude(gussetPts, 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.018 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const xRail = sgn * L.chassisHalfW;
        makeStrutBetween(
            `aframe_front_leg_${tag}`,
            [xRail, L.chassisTopY - 0.05 * S, L.frontAxleZ - 0.02 * S],
            [xRail, L.crossbarY + 0.03 * S, L.crossbarZ],
            [0.088 * S, 0.076 * S], matWood, { embed: 0.03 * S, radialSeg: 8, parent: chassisPivot }
        );
        makeStrutBetween(
            `aframe_rear_leg_${tag}`,
            [xRail, L.chassisTopY - 0.05 * S, -0.34 * S],
            [xRail, L.crossbarY + 0.03 * S, L.crossbarZ],
            [0.088 * S, 0.076 * S], matWood, { embed: 0.03 * S, radialSeg: 8, parent: chassisPivot }
        );
        makeStrutBetween(
            `aframe_kingpost_${tag}`,
            [xRail, L.chassisTopY - 0.05 * S, L.crossbarZ],
            [xRail, L.crossbarY + 0.02 * S, L.crossbarZ],
            [0.078 * S, 0.072 * S], matWoodDark, { embed: 0.03 * S, radialSeg: 8, parent: chassisPivot }
        );

        const gusset = makeMesh(`aframe_apex_gusset_${tag}`, apexGussetGeo, matIron);
        gusset.position.set(sgn * (L.chassisHalfW + 0.095 * S), L.crossbarY - 0.04 * S, L.crossbarZ);
        chassisPivot.add(gusset);
    }
    apexGussetGeo.dispose();

    const crossbar = makeMesh(
        'aframe_crossbar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisHalfW * 2 + 0.34 * S, 0.21 * S, 0.22 * S, 0.026 * S, 2, 2.35)),
        matWood
    );
    crossbar.position.set(0, L.crossbarY, L.crossbarZ);
    chassisPivot.add(markNamedPart(crossbar));

    const padMesh = makeMesh(
        'crossbar_leather_pad',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.25 * S, 0.14 * S, 0.035 * S, 2, 2.15)),
        matLeather
    );
    padMesh.position.set(0, L.crossbarY, L.crossbarZ - 0.11 * S);
    chassisPivot.add(padMesh);

    for (const sgn of [-1, 1]) {
        const tie = makeMesh(`pad_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.05 * S, 0.26 * S, 0.25 * S, 0.008 * S, 1, 2.5), matIron);
        tie.position.set(sgn * 0.16 * S, L.crossbarY, L.crossbarZ - 0.01 * S);
        chassisPivot.add(tie);
    }

    // 3. Torsion Rope Skein & Side Ratchet Capstans
    const skeinGeo = makeLatheProfile([
        [0, -L.chassisHalfW],
        [0.095 * S, -L.chassisHalfW],
        [0.115 * S, -L.chassisHalfW * 0.45],
        [0.102 * S, 0],
        [0.115 * S, L.chassisHalfW * 0.45],
        [0.095 * S, L.chassisHalfW],
        [0, L.chassisHalfW]
    ], lodSeg(14, 10));
    skeinGeo.rotateZ(Math.PI * 0.5);
    const torsionSkein = makeMesh('torsion_rope_skein', skeinGeo, matRope);
    torsionSkein.position.set(0, L.torsionY, L.torsionZ);
    chassisPivot.add(markNamedPart(torsionSkein));
    skeinGeo.dispose();

    const capstanGeo = makeBeveledExtrude(makeCogPoints(8, 0.145 * S, 0.108 * S, 0.48), 0.065 * S, 0.01 * S, { axis: 'x' });
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`torsion_capstan_${sgn > 0 ? 'l' : 'r'}`, capstanGeo, matBrass);
        cap.position.set(sgn * (L.chassisHalfW + L.railW * 0.5 + 0.036 * S), L.torsionY, L.torsionZ);
        chassisPivot.add(cap);
    }
    capstanGeo.dispose();

    // 4. Articulated Throwing Arm (Zeroed arm_pivot -> arm_offset with drawBack pitch)
    const armPivot = markNamedPart(mountPivotAtLocal('arm_pivot', chassisPivot, [0, L.torsionY, L.torsionZ], {
        role: 'catapult_arm', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-72, 12] }
    }));
    const armOffset = makeOffsetGroup(armPivot, 'arm_offset', { rot: [L.armPitch, 0, 0] });

    const armBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, L.armLen, 0.175 * S, 0.024 * S, 2, 2.35, 0.72));
    const armBeam = makeMesh('throwing_arm_beam', armBeamGeo, matWood);
    armBeam.position.set(0, L.armLen * 0.5 - 0.08 * S, 0);
    armOffset.add(markNamedPart(armBeam));
    armBeamGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const yCol = (0.36 + i * 0.52) * S;
        const wCol = (0.186 - i * 0.012) * S;
        const collar = makeMesh(`arm_iron_collar_${i}`, makeRoundedBox(wCol, 0.075 * S, wCol + 0.012 * S, 0.008 * S, 1, 2.5), matIron);
        collar.position.set(0, yCol, 0);
        armOffset.add(collar);
    }

    // Hollowed Wooden & Iron-Banded Throwing Spoon / Cup at top of arm
    const spoonY = L.armLen - 0.06 * S;
    const spoonZ = -0.10 * S;
    const spoonGeo = makeLatheProfile([
        [0, 0],
        [L.rSpoon * 0.62, 0.015 * S],
        [L.rSpoon * 0.98, 0.11 * S],
        [L.rSpoon * 1.04, 0.22 * S],
        [L.rSpoon * 0.88, 0.22 * S],
        [L.rSpoon * 0.78, 0.095 * S],
        [0, 0.055 * S]
    ], lodSeg(16, 12));
    spoonGeo.rotateX(-Math.PI * 0.5);
    const spoonCup = makeMesh('throwing_arm_spoon', spoonGeo, matWoodDark);
    spoonCup.position.set(0, spoonY, spoonZ);
    armOffset.add(markNamedPart(spoonCup));
    spoonGeo.dispose();

    const spoonRimGeo = new THREE.TorusGeometry(L.rSpoon * 0.96, 0.022 * S, 7, 16);
    const spoonRim = makeMesh('spoon_iron_rim', spoonRimGeo, matIron);
    spoonRim.position.set(0, spoonY, spoonZ - 0.19 * S);
    armOffset.add(spoonRim);
    spoonRimGeo.dispose();

    // Loaded Stone Projectile inside Throwing Spoon (+ localized pitch embers glowing in nightMode)
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, { wSeg: 10, hSeg: 8, amp: 0.11, freq: 2.3, seed: 17 })));
    const loadedBoulder = makeMesh('loaded_boulder', boulderGeo, matStone);
    loadedBoulder.position.set(0, spoonY, spoonZ - 0.14 * S);
    loadedBoulder.rotation.set(0.3, 0.5, 0.2);
    armOffset.add(markNamedPart(loadedBoulder));

    const pitchBandGeo = new THREE.TorusGeometry(L.rBoulder * 0.82, 0.024 * S, 6, 12);
    const pitchEmber = makeMesh('boulder_pitch_ember', pitchBandGeo, matEmissive, false);
    pitchEmber.position.set(0, spoonY, spoonZ - 0.15 * S);
    pitchEmber.rotation.set(0.45, 0.3, 0.2);
    armOffset.add(pitchEmber);
    pitchBandGeo.dispose();

    // Iron Pullback Eye Ring on the rear face of the throwing arm
    const ringDist = L.armLen * 0.74;
    const armRingGeo = new THREE.TorusGeometry(0.058 * S, 0.016 * S, 6, 12);
    armRingGeo.rotateY(Math.PI * 0.5);
    const armPullRing = makeMesh('arm_pullback_ring', armRingGeo, matIron);
    armPullRing.position.set(0, ringDist, -0.095 * S);
    armOffset.add(armPullRing);
    armRingGeo.dispose();

    // 5. Rear Windlass Ratchet Winch (winch_pivot with radial_x AO) & Taut Pullback Rope
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, 0.20 * S, 0.018 * S, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const post = makeMesh(`winch_stanchion_${sgn > 0 ? 'l' : 'r'}`, stanchionGeo, matWoodDark);
        post.position.set(sgn * L.chassisHalfW, L.chassisTopY + 0.12 * S, L.winchZ);
        chassisPivot.add(post);
    }
    stanchionGeo.dispose();

    const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', chassisPivot, [0, L.winchY, L.winchZ], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const drumHalfW = L.chassisHalfW + 0.14 * S;
    const drumGeo = makeLatheProfile([
        [0, -drumHalfW],
        [0.055 * S, -drumHalfW],
        [0.055 * S, -L.chassisHalfW + 0.08 * S],
        [L.rDrum, -L.chassisHalfW + 0.08 * S],
        [L.rDrum, L.chassisHalfW - 0.08 * S],
        [0.055 * S, L.chassisHalfW - 0.08 * S],
        [0.055 * S, drumHalfW],
        [0, drumHalfW]
    ], lodSeg(12, 8));
    drumGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(markNamedPart(makeMesh('winch_drum_shaft', drumGeo, matWheelWood)));
    drumGeo.dispose();

    const winchCoilGeo = makeLatheProfile([
        [0, -0.26 * S],
        [L.rDrum + 0.028 * S, -0.24 * S],
        [L.rDrum + 0.036 * S, 0],
        [L.rDrum + 0.028 * S, 0.24 * S],
        [0, 0.26 * S]
    ], lodSeg(14, 10));
    winchCoilGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(makeMesh('winch_coiled_rope', winchCoilGeo, matWinchRope));
    winchCoilGeo.dispose();

    const ratchetGeo = makeBeveledExtrude(makeCogPoints(12, 0.185 * S, 0.138 * S, 0.44), 0.042 * S, 0.008 * S, { axis: 'x' });
    const ratchetWheel = makeMesh('winch_ratchet_gear', ratchetGeo, matWheelIron);
    ratchetWheel.position.set(L.chassisHalfW - 0.12 * S, 0, 0);
    winchPivot.add(ratchetWheel);
    ratchetGeo.dispose();

    const crankArmGeo = makeRoundedBox(0.038 * S, 0.34 * S, 0.048 * S, 0.008 * S, 1, 2.5);
    const crankGripGeo = makeLatheProfile([[0, 0], [0.032 * S, 0.01 * S], [0.036 * S, 0.14 * S], [0.028 * S, 0.18 * S], [0, 0.18 * S]], 8);
    crankGripGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cArm = makeMesh(`winch_crank_arm_${tag}`, crankArmGeo, matWheelIron);
        cArm.position.set(sgn * (drumHalfW + 0.012 * S), sgn * 0.13 * S, 0);
        const cGrip = makeMesh(`winch_crank_grip_${tag}`, crankGripGeo, matWheelWood);
        cGrip.position.set(sgn * (drumHalfW + 0.022 * S), sgn * 0.27 * S, 0);
        if (sgn < 0) cGrip.rotation.y = Math.PI;
        winchPivot.add(cArm, cGrip);
    }
    crankArmGeo.dispose();
    crankGripGeo.dispose();

    // Ratchet pawl stopper on left stanchion
    const pawl = makeMesh('winch_ratchet_pawl', makeRoundedBox(0.038 * S, 0.045 * S, 0.18 * S, 0.008 * S, 1, 2.5), matBrass);
    pawl.position.set(L.chassisHalfW - 0.12 * S, L.winchY + 0.175 * S, L.winchZ + 0.06 * S);
    pawl.rotation.x = 0.28;
    chassisPivot.add(pawl);

    // Taut pullback rope connecting windlass drum to the exact current position of armPullRing
    const ringWorldY = L.torsionY + ringDist * Math.cos(L.armPitch) - (-0.095 * S) * Math.sin(L.armPitch);
    const ringWorldZ = L.torsionZ + ringDist * Math.sin(L.armPitch) + (-0.095 * S) * Math.cos(L.armPitch);
    const ropePts = [
        [0, L.winchY + L.rDrum * 0.85, L.winchZ + 0.04 * S],
        [0, (L.winchY + ringWorldY) * 0.5 - 0.03 * S, (L.winchZ + ringWorldZ) * 0.5],
        [0, ringWorldY, ringWorldZ]
    ];
    const pullbackRopeGeo = makeTaperedTube(ropePts, 0.022 * S, 10, 7);
    chassisPivot.add(makeMesh('winch_pullback_rope', pullbackRopeGeo, matRope));
    pullbackRopeGeo.dispose();

    // 6. Optional Armored Front Mantlet Shield + 512px Heraldry Crest (Structure Knob)
    if (L.hasFrontShield) {
        const shieldGroup = makeGroup('front_mantlet_shield');
        shieldGroup.position.set(0, L.chassisTopY + 0.34 * S, L.length * 0.5 - 0.04 * S);
        shieldGroup.rotation.x = -0.18;
        chassisPivot.add(shieldGroup);

        const shieldW = L.chassisHalfW * 1.92;
        const shieldH = 0.86 * S;
        const shieldBody = makeMesh(
            'mantlet_shield_body',
            bakeConvexEdgeHighlight(makeRoundedBox(shieldW, shieldH, 0.10 * S, 0.022 * S, 2, 2.35)),
            matWood
        );
        shieldGroup.add(markNamedPart(shieldBody));

        for (const yBar of [-0.26 * S, 0.26 * S]) {
            const bar = makeMesh(`mantlet_iron_bar_${yBar > 0 ? 'top' : 'bot'}`, makeRoundedBox(shieldW + 0.03 * S, 0.075 * S, 0.125 * S, 0.01 * S, 1, 2.5), matIron);
            bar.position.set(0, yBar, 0);
            shieldGroup.add(bar);
        }
        for (const sgn of [-1, 1]) {
            const post = makeMesh(`mantlet_brace_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, shieldH * 0.92, 0.09 * S, 0.012 * S, 1, 2.4), matWoodDark);
            post.position.set(sgn * (shieldW * 0.36), -0.08 * S, -0.07 * S);
            shieldGroup.add(post);
        }

        mountSurfaceDecal('decal_mantlet_heraldry', shieldBody, heraldryDecalMat, [0.54 * S, 0.54 * S], {
            face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: shieldGroup
        });
    }

    // 7. Hero Asymmetry: Left Side Boulder Ammo Rack (+X) & Right Hanging Siege Lantern (-X)
    const rackZ = -0.06 * S;
    const rackX = L.chassisHalfW + 0.14 * S;
    const rackTray = makeMesh('side_ammo_rack_tray', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.06 * S, 0.72 * S, 0.014 * S, 1, 2.4)), matWoodDark);
    rackTray.position.set(rackX, L.chassisY - 0.02 * S, rackZ);
    const rackGuard = makeMesh('side_ammo_rack_guard', makeRoundedBox(0.04 * S, 0.15 * S, 0.72 * S, 0.008 * S, 1, 2.5), matIron);
    rackGuard.position.set(rackX + 0.13 * S, L.chassisY + 0.06 * S, rackZ);
    chassisPivot.add(rackTray, rackGuard);

    for (let i = 0; i < 2; i++) {
        const spare = makeMesh(`spare_boulder_${i}`, boulderGeo, matStone);
        spare.scale.setScalar(0.84);
        spare.position.set(rackX + 0.01 * S, L.chassisY + 0.14 * S, rackZ + (i === 0 ? -0.17 * S : 0.17 * S));
        spare.rotation.set(rand() * 2.0, rand() * 2.0, rand() * 2.0);
        chassisPivot.add(spare);
    }
    boulderGeo.dispose();

    const lanternX = -(L.chassisHalfW + 0.24 * S);
    const lanternY = L.crossbarY - 0.22 * S;
    const lanternZ = L.crossbarZ + 0.02 * S;
    makeStrutBetween(
        'lantern_davit_arm',
        [-L.chassisHalfW, L.crossbarY, L.crossbarZ],
        [lanternX, L.crossbarY - 0.02 * S, lanternZ],
        0.022 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot }
    );
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.105 * S, 0.02 * S], [0.06 * S, 0.09 * S], [0.02 * S, 0.14 * S], [0, 0.14 * S]], 8);
    const lanternCap = makeMesh('siege_lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(lanternX, lanternY + 0.08 * S, lanternZ);
    const lanternGlassGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.082 * S, 0.14 * S], [0, 0.14 * S]], 8);
    const lanternGlass = makeMesh('siege_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, lanternY - 0.06 * S, lanternZ);
    const lanternCore = makeMesh('siege_lantern_flame', new THREE.SphereGeometry(0.042 * S, 8, 6), matEmissive, false);
    lanternCore.position.set(lanternX, lanternY + 0.01 * S, lanternZ);
    const lanternBase = makeMesh('siege_lantern_base', makeRoundedBox(0.14 * S, 0.04 * S, 0.14 * S, 0.01 * S, 1, 2.5), matIron);
    lanternBase.position.set(lanternX, lanternY - 0.075 * S, lanternZ);
    chassisPivot.add(lanternCap, lanternGlass, lanternCore, lanternBase);
    lanternCapGeo.dispose();
    lanternGlassGeo.dispose();

    // 8. Four Heavy Medieval Spoked Siege Wheels (radial_x AO, Steer Front + Roll All 4)
    const wheelSeg = lodSeg(18, 12);
    const tireBandGeo = makeLatheProfile([
        [L.rWheel - 0.032 * S, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.46],
        [L.rWheel, L.wheelW * 0.46],
        [L.rWheel - 0.032 * S, L.wheelW * 0.5],
        [L.rWheel - 0.036 * S, L.wheelW * 0.46],
        [L.rWheel - 0.036 * S, -L.wheelW * 0.46]
    ], wheelSeg);
    tireBandGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [L.rWheel - 0.115 * S, -L.wheelW * 0.44],
        [L.rWheel - 0.030 * S, -L.wheelW * 0.44],
        [L.rWheel - 0.030 * S, L.wheelW * 0.44],
        [L.rWheel - 0.115 * S, L.wheelW * 0.44],
        [L.rWheel - 0.115 * S, -L.wheelW * 0.44]
    ], wheelSeg);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.64],
        [L.rHub * 0.86, -L.wheelW * 0.64],
        [L.rHub, -L.wheelW * 0.36],
        [L.rHub, L.wheelW * 0.36],
        [L.rHub * 0.86, L.wheelW * 0.64],
        [0, L.wheelW * 0.64]
    ], lodSeg(12, 8));
    hubGeo.rotateZ(Math.PI * 0.5);

    const capGeo = makeLatheProfile([
        [0, -0.025 * S], [0.068 * S, -0.025 * S], [0.068 * S, 0.03 * S], [0.042 * S, 0.055 * S], [0, 0.055 * S]
    ], 8);
    capGeo.rotateZ(Math.PI * 0.5);

    const spokeLen = L.rWheel - L.rHub - 0.04 * S;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW * 0.42, spokeLen, 0.072 * S, 0.012 * S, 1, 2.4));

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(
            `axle_shaft_${axleTag}`,
            [-L.trackHalfW, L.axleY, zPos],
            [L.trackHalfW, L.axleY, zPos],
            L.rAxle, matIron, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.axleY, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-24, 24] }
                })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(
                `wheel_${axleTag}${side}_pivot`,
                host,
                canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.axleY, zPos],
                { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
            ));

            wPivot.add(makeMesh(`wheel_tire_${axleTag}${side}`, tireBandGeo, matWheelIron));
            wPivot.add(makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood));
            wPivot.add(makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelWood));

            const hubCap = makeMesh(`wheel_cap_${axleTag}${side}`, capGeo, matWheelBrass);
            hubCap.position.set(sgn * (L.wheelW * 0.62), 0, 0);
            if (sgn > 0) hubCap.rotation.y = Math.PI;
            wPivot.add(hubCap);

            for (let k = 0; k < 6; k++) {
                const ang = (k / 6) * Math.PI * 2;
                const rMid = L.rHub + spokeLen * 0.46;
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelWood);
                spoke.position.set(0, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
                spoke.rotation.x = ang;
                wPivot.add(spoke);
            }
        }
    }
    tireBandGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    capGeo.dispose();
    spokeGeo.dispose();
    rivetGeo.dispose();

    // 9. Standard Sockets & Analytical Physics Colliders
    addSocket('driver_seat', chassisPivot, [0, L.chassisTopY + 0.02 * S, -L.length * 0.28], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', armOffset, [0, spoonY + 0.08 * S, spoonZ - 0.14 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('ammo_slot', armOffset, [0, spoonY, spoonZ - 0.14 * S], [0, 0, 0], {
        accepts: ['projectile']
    });

    addAutoCollider(chassisPivot, { name: 'col_catapult_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(armOffset, { name: 'col_catapult_arm', type: 'box', parentNode: armOffset, layer: 'vehicle' });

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
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}