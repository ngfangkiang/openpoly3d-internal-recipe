// Asset: covered_supply_wagon | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy oak supply wagon with arched canvas canopy, spoked iron-rimmed wheels,
// hinged tailgate, hitch tongue, interior cargo, side water cask, spare wheel, and brass lantern.

export const meta = {
    id: 'covered_supply_wagon',
    name: 'Covered Supply Wagon',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.5,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'cargo_transport', 'openable_tailgate'],
    sceneTags: ['wagon', 'supply', 'caravan', 'medieval', 'frontier', 'vehicle', 'wood', 'canvas'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'frontier_oak',
            options: ['frontier_oak', 'royal_convoy', 'ironwood_caravan']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Frontier Supply Wagon',
            values: { colorway: 'frontier_oak', accentColor: '', bedLength: 3.2, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Cart',
            values: { colorway: 'frontier_oak', accentColor: '', bedLength: 2.8, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Royal Convoy',
            values: { colorway: 'royal_convoy', accentColor: '', bedLength: 3.6, hasCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Watch Caravan',
            values: { colorway: 'ironwood_caravan', accentColor: '#FF9E2C', bedLength: 3.4, hasCanopy: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Timber Hauler',
            values: { colorway: 'royal_convoy', accentColor: '#D4A24C', bedLength: 3.0, hasCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['draft_work_horse', 'wooden_supply_crate', 'frontier_camp_lantern', 'cobblestone_trade_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frontier_oak', 'royal_convoy', 'ironwood_caravan'], 'frontier_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 2.8, 3.6, 3.2);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasCanopy, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        frontier_oak: {
            wood: '#9C6B3F',
            darkWood: '#6A4424',
            canvas: '#F2E7D3',
            leather: '#5A3A22',
            iron: '#3A414A',
            brass: '#D4A24C',
            emblem: '#A63A3A',
            light: '#FF9E2C'
        },
        royal_convoy: {
            wood: '#8A5A36',
            darkWood: '#4E311B',
            canvas: '#EDF2F7',
            leather: '#4B2E1E',
            iron: '#343C48',
            brass: '#E2B44F',
            emblem: '#2F6FD6',
            light: '#FFB84D'
        },
        ironwood_caravan: {
            wood: '#6E503B',
            darkWood: '#3E2C20',
            canvas: '#D9CBB5',
            leather: '#3F281A',
            iron: '#2C313A',
            brass: '#C99642',
            emblem: '#3B8C5A',
            light: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.frontier_oak;
    const lanternHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        bedL: bedLength * S,
        halfBedL: bedLength * 0.5 * S,
        bedW: 1.56 * S,
        halfBedW: 0.78 * S,
        bedFloorY: 0.74 * S,
        wallH: 0.66 * S,
        wallThick: 0.068 * S,
        rWheelFront: 0.44 * S,
        rWheelRear: 0.54 * S,
        wheelW: 0.115 * S,
        frontAxleZ: bedLength * 0.34 * S,
        rearAxleZ: -bedLength * 0.33 * S,
        trackHalfW: 0.90 * S,
        canopyArchH: 1.06 * S,
        canopyTopY: 0.74 * S + 0.66 * S + 1.06 * S,
        tongueLen: 1.48 * S,
        hasCanopy
    });

    const matWood = makeMat('mat_wagon_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_wagon_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matCanvas = makeMat('mat_wagon_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matBurlap = makeMat('mat_wagon_burlap', 'cloth_accent', {
        color: '#C7AE83', roughness: 0.90, metalness: 0.01, microKind: 'woven_basket'
    });
    const matLeather = makeMat('mat_wagon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matIron = makeMat('mat_wagon_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_wagon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWheelWood = makeMat('mat_wagon_wheel_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x'
    });
    const matWheelIron = makeMat('mat_wagon_wheel_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matWheelBrass = makeMat('mat_wagon_wheel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_wagon_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matLantern = makeMat('mat_wagon_lantern', 'emissive_core', {
        color: lanternHex, roughness: 0.14, metalness: 0.05,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGuildDecal = makeCanvasDecal('mat_wagon_guild_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2616';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.emblem;
        ctx.beginPath();
        ctx.arc(w * 0.24, h * 0.5, h * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('★', w * 0.24, h * 0.51, h * 0.44);
        ctx.textAlign = 'left';
        ctx.font = 'bold 44px sans-serif';
        ctx.fillText('SUPPLY CO.', w * 0.42, h * 0.40, w * 0.52);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('CARAVAN NO. 04', w * 0.42, h * 0.66, w * 0.52);
    }, { width: 512, height: 256, roughness: 0.68, metalness: 0.04 });

    const matRearTagDecal = makeCanvasDecal('mat_wagon_rear_tag', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2F2217';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F5E9D3';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PROV-04', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 192, roughness: 0.72, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frontier_oak;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_wagon_wood) matByName.mat_wagon_wood.color.set(p.wood);
        if (matByName.mat_wagon_dark_wood) matByName.mat_wagon_dark_wood.color.set(p.darkWood);
        if (matByName.mat_wagon_wheel_wood) matByName.mat_wagon_wheel_wood.color.set(p.darkWood);
        if (matByName.mat_wagon_canvas) matByName.mat_wagon_canvas.color.set(p.canvas);
        if (matByName.mat_wagon_leather) matByName.mat_wagon_leather.color.set(p.leather);
        if (matByName.mat_wagon_brass) matByName.mat_wagon_brass.color.set(p.brass);
        if (matByName.mat_wagon_wheel_brass) matByName.mat_wagon_wheel_brass.color.set(p.brass);
        if (matByName.mat_wagon_lantern) {
            matByName.mat_wagon_lantern.color.set(lx);
            setDayEmissive(matByName.mat_wagon_lantern, lx, 0.25);
            setNightEmissive(matByName.mat_wagon_lantern, lx, 1.65);
        }
    });

    // Helper: Sculpted spoked wagon wheel centered at [0, 0, 0] with axle along local X
    function buildSpokedWheel(prefix, parentPivot, rOuter, widthW, spokeCount) {
        const grp = makeGroup(`${prefix}_grp`);
        const halfW = widthW * 0.5;
        const rTireIn = rOuter - 0.022 * S;
        const rFelloeIn = rTireIn - 0.056 * S;
        const rHub = 0.088 * S;

        const tireGeo = makeLatheProfile([
            [rTireIn, -halfW],
            [rOuter, -halfW + 0.006 * S],
            [rOuter, halfW - 0.006 * S],
            [rTireIn, halfW],
            [rTireIn, -halfW]
        ], 20);
        tireGeo.rotateZ(Math.PI * 0.5);
        grp.add(makeMesh(`${prefix}_tire`, tireGeo, matWheelIron));
        tireGeo.dispose();

        const felloeGeo = makeLatheProfile([
            [rFelloeIn, -halfW * 0.90],
            [rTireIn + 0.004 * S, -halfW * 0.90],
            [rTireIn + 0.004 * S, halfW * 0.90],
            [rFelloeIn, halfW * 0.90],
            [rFelloeIn, -halfW * 0.90]
        ], 20);
        felloeGeo.rotateZ(Math.PI * 0.5);
        grp.add(makeMesh(`${prefix}_felloe`, felloeGeo, matWheelWood));
        felloeGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, -widthW * 0.92],
            [rHub * 0.72, -widthW * 0.92],
            [rHub, -widthW * 0.45],
            [rHub * 1.08, 0],
            [rHub, widthW * 0.45],
            [rHub * 0.72, widthW * 0.92],
            [0, widthW * 0.92]
        ], 12);
        hubGeo.rotateZ(Math.PI * 0.5);
        grp.add(makeMesh(`${prefix}_hub`, hubGeo, matWheelWood));
        hubGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, -widthW * 1.08],
            [rHub * 0.58, -widthW * 1.08],
            [rHub * 0.66, -widthW * 0.88],
            [0, -widthW * 0.88]
        ], 10);
        capGeo.rotateZ(Math.PI * 0.5);
        const capL = makeMesh(`${prefix}_cap_a`, capGeo, matWheelBrass);
        const capR = makeMesh(`${prefix}_cap_b`, capGeo, matWheelBrass);
        capR.rotation.y = Math.PI;
        grp.add(capL, capR);
        capGeo.dispose();

        const bandGeo = makeLatheProfile([
            [rHub * 0.94, -0.016 * S],
            [rHub * 1.05, -0.016 * S],
            [rHub * 1.05, 0.016 * S],
            [rHub * 0.94, 0.016 * S],
            [rHub * 0.94, -0.016 * S]
        ], 12);
        bandGeo.rotateZ(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const band = makeMesh(`${prefix}_hub_band_${sgn > 0 ? 'a' : 'b'}`, bandGeo, matWheelIron);
            band.position.x = sgn * widthW * 0.56;
            grp.add(band);
        }
        bandGeo.dispose();

        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const y0 = Math.cos(ang) * (rHub * 0.65);
            const z0 = Math.sin(ang) * (rHub * 0.65);
            const y1 = Math.cos(ang) * (rFelloeIn + 0.018 * S);
            const z1 = Math.sin(ang) * (rFelloeIn + 0.018 * S);
            makeStrutBetween(`${prefix}_spoke_${i}`, [0, y0, z0], [0, y1, z1], [0.022 * S, 0.016 * S], matWheelWood, {
                radialSeg: 6, parent: grp
            });
        }
        parentPivot.add(grp);
        return grp;
    }

    // Helper: Banded oak barrel (closed watertight lathe)
    function buildOakBarrel(name, parent, pos, rMid, heightB, rotY = 0) {
        const g = makeGroup(name);
        g.position.set(pos[0], pos[1], pos[2]);
        g.rotation.y = rotY;
        const rEnd = rMid * 0.80;
        const barrelGeo = makeLatheProfile([
            [0, 0],
            [rEnd, 0],
            [rEnd * 1.02, heightB * 0.08],
            [rMid * 0.96, heightB * 0.28],
            [rMid, heightB * 0.50],
            [rMid * 0.96, heightB * 0.72],
            [rEnd * 1.02, heightB * 0.92],
            [rEnd, heightB],
            [0, heightB]
        ], 14);
        g.add(makeMesh(`${name}_staves`, barrelGeo, matDarkWood));
        barrelGeo.dispose();

        for (const [idx, yFrac, radScale] of [[0, 0.16, 0.91], [1, 0.84, 0.91]]) {
            const rH = rMid * radScale;
            const hoopGeo = makeLatheProfile([
                [rH - 0.006 * S, -0.018 * S],
                [rH + 0.012 * S, -0.018 * S],
                [rH + 0.012 * S, 0.018 * S],
                [rH - 0.006 * S, 0.018 * S],
                [rH - 0.006 * S, -0.018 * S]
            ], 14);
            const hoop = makeMesh(`${name}_hoop_${idx}`, hoopGeo, matIron);
            hoop.position.y = heightB * yFrac;
            g.add(hoop);
            hoopGeo.dispose();
        }
        parent.add(g);
        return g;
    }

    // 1. Single-Root Kinematic Tree: anim_root -> chassis_pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 2. Undercarriage Frame Rails, Bolsters & Reach Braces
    const frameY = L.bedFloorY - 0.085 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, L.bedL * 0.94, 0.014 * S, 2, 2.5)), matDarkWood);
        rail.position.set(sgn * (L.halfBedW - 0.24 * S), frameY, 0);
        chassisPivot.add(rail);
    }

    const frontBolsterH = L.bedFloorY - L.rWheelFront - 0.03 * S;
    const frontBolster = makeMesh('bolster_front', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.86, frontBolsterH, 0.16 * S, 0.016 * S, 2, 2.5)), matDarkWood);
    frontBolster.position.set(0, L.rWheelFront + frontBolsterH * 0.5, L.frontAxleZ);

    const rearBolsterH = L.bedFloorY - L.rWheelRear - 0.02 * S;
    const rearBolster = makeMesh('bolster_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.86, rearBolsterH, 0.16 * S, 0.016 * S, 2, 2.5)), matDarkWood);
    rearBolster.position.set(0, L.rWheelRear + rearBolsterH * 0.5, L.rearAxleZ);

    const turntableGeo = makeLatheProfile([
        [0.14 * S, -0.022 * S],
        [0.24 * S, -0.022 * S],
        [0.24 * S, 0.022 * S],
        [0.14 * S, 0.022 * S],
        [0.14 * S, -0.022 * S]
    ], 16);
    const turntable = makeMesh('fifth_wheel_ring', turntableGeo, matIron);
    turntable.position.set(0, L.rWheelFront + 0.08 * S, L.frontAxleZ);
    turntableGeo.dispose();

    const reachBeam = makeMesh('reach_beam_center', makeRoundedBox(0.095 * S, 0.085 * S, (L.frontAxleZ - L.rearAxleZ) + 0.16 * S, 0.012 * S, 1, 2.6), matDarkWood);
    reachBeam.position.set(0, L.rWheelRear + 0.02 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);
    chassisPivot.add(frontBolster, rearBolster, turntable, reachBeam);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`reach_brace_${tag}`, [0, L.rWheelRear + 0.02 * S, 0], [sgn * 0.52 * S, L.rWheelRear + 0.02 * S, L.rearAxleZ], 0.026 * S, matIron, {
            radialSeg: 6, parent: chassisPivot
        });
        makeStrutBetween(`front_brace_${tag}`, [0, L.rWheelFront + 0.06 * S, L.frontAxleZ - 0.55 * S], [sgn * 0.50 * S, L.rWheelFront + 0.05 * S, L.frontAxleZ], 0.024 * S, matIron, {
            radialSeg: 6, parent: chassisPivot
        });
    }

    // 3. Articulated Front Hitch Tongue & Doubletree Yoke
    const hitchTonguePivot = markNamedPart(mountPivotAtLocal('hitch_tongue_pivot', chassisPivot, [0, L.rWheelFront + 0.04 * S, L.frontAxleZ + 0.06 * S], {
        role: 'hitch_tongue', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 22], y: [-24, 24] }
    }));
    const tonguePole = makeMesh('hitch_pole', bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.072 * S, L.tongueLen, 0.014 * S, 2, 2.5)), matDarkWood);
    tonguePole.position.set(0, 0, L.tongueLen * 0.5);
    const tongueTip = makeMesh('hitch_tip_iron', makeRoundedBox(0.092 * S, 0.088 * S, 0.16 * S, 0.012 * S, 1, 2.5), matIron);
    tongueTip.position.set(0, 0, L.tongueLen - 0.06 * S);
    const doubletree = makeMesh('hitch_doubletree', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.065 * S, 0.092 * S, 0.014 * S, 2, 2.5)), matWood);
    doubletree.position.set(0, 0.045 * S, 0.42 * S);
    const hitchPin = makeMesh('hitch_kingpin', makeRoundedBox(0.045 * S, 0.14 * S, 0.045 * S, 0.010 * S, 1, 2.5), matBrass);
    hitchPin.position.set(0, 0.03 * S, 0.42 * S);
    hitchTonguePivot.add(tonguePole, tongueTip, doubletree, hitchPin);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const st = makeMesh(`singletree_${tag}`, makeRoundedBox(0.46 * S, 0.048 * S, 0.062 * S, 0.010 * S, 1, 2.5), matWood);
        st.position.set(sgn * 0.44 * S, 0.045 * S, 0.56 * S);
        hitchTonguePivot.add(st);
        makeStrutBetween(`clevis_link_${tag}`, [sgn * 0.44 * S, 0.045 * S, 0.42 * S], [sgn * 0.44 * S, 0.045 * S, 0.56 * S], 0.016 * S, matIron, {
            radialSeg: 6, parent: hitchTonguePivot
        });
    }

    // 4. Wagon Bed Floor, Planked Sideboards, Structural Ribs & Driver Bench
    const bedFloor = markNamedPart(makeMesh('wagon_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.085 * S, L.bedL, 0.014 * S, 2, 2.6)), matWood));
    bedFloor.position.set(0, L.bedFloorY, 0);
    chassisPivot.add(bedFloor);

    const wallCenterY = L.bedFloorY + L.wallH * 0.5 + 0.02 * S;
    const wallTopY = L.bedFloorY + L.wallH + 0.02 * S;
    const sideWalls = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = makeMesh(`side_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, L.wallH, L.bedL, 0.014 * S, 2, 2.5)), matWood);
        wall.position.set(sgn * (L.halfBedW - L.wallThick * 0.5), wallCenterY, 0);
        sideWalls[tag] = wall;

        const topRail = makeMesh(`top_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.042 * S, 0.064 * S, L.bedL + 0.04 * S, 0.014 * S, 2, 2.4)), matDarkWood);
        topRail.position.set(sgn * (L.halfBedW - L.wallThick * 0.42), wallTopY + 0.024 * S, 0);

        const bottomRub = makeMesh(`bottom_rub_rail_${tag}`, makeRoundedBox(0.036 * S, 0.072 * S, L.bedL + 0.02 * S, 0.008 * S, 1, 2.5), matIron);
        bottomRub.position.set(sgn * (L.halfBedW + 0.010 * S), L.bedFloorY + 0.01 * S, 0);

        chassisPivot.add(wall, topRail, bottomRub);

        const ribCount = 5;
        for (let i = 0; i < ribCount; i++) {
            const zRib = -L.halfBedL + 0.14 * S + (i / (ribCount - 1)) * (L.bedL - 0.28 * S);
            const rib = makeMesh(`side_rib_${tag}_${i}`, makeRoundedBox(0.044 * S, L.wallH + 0.06 * S, 0.066 * S, 0.010 * S, 1, 2.4), matDarkWood);
            rib.position.set(sgn * (L.halfBedW + 0.014 * S), wallCenterY, zRib);
            const bracket = makeMesh(`bow_socket_${tag}_${i}`, makeRoundedBox(0.058 * S, 0.088 * S, 0.082 * S, 0.010 * S, 1, 2.4), matIron);
            bracket.position.set(sgn * (L.halfBedW + 0.016 * S), wallTopY - 0.05 * S, zRib);
            chassisPivot.add(rib, bracket);
        }

        // Emblem nameplate mounted proud on outer sideboard
        const plaque = makeMesh(`guild_plaque_${tag}`, makeRoundedBox(0.022 * S, 0.34 * S, 0.64 * S, 0.006 * S, 1, 2.5), matDarkWood);
        plaque.position.set(sgn * (L.halfBedW + 0.028 * S), wallCenterY + 0.02 * S, 0.08 * S);
        chassisPivot.add(plaque);
        mountSurfaceDecal(`guild_decal_${tag}`, plaque, matGuildDecal, [0.58 * S, 0.30 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
        });
    }

    // Front bulkhead, angled footboard, side step stirrups & driver's bench
    const frontBulkhead = makeMesh('front_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - L.wallThick * 1.6, L.wallH * 0.96, L.wallThick, 0.014 * S, 2, 2.5)), matWood);
    frontBulkhead.position.set(0, wallCenterY - 0.01 * S, L.halfBedL - L.wallThick * 0.5);

    const footboard = makeMesh('driver_footboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.86, 0.062 * S, 0.42 * S, 0.012 * S, 2, 2.5)), matDarkWood);
    footboard.position.set(0, L.bedFloorY + 0.14 * S, L.halfBedL + 0.16 * S);
    footboard.rotation.x = -0.34;

    const dashRail = makeMesh('driver_dash_rail', makeRoundedBox(L.bedW * 0.88, 0.052 * S, 0.052 * S, 0.010 * S, 1, 2.5), matIron);
    dashRail.position.set(0, L.bedFloorY + 0.44 * S, L.halfBedL + 0.28 * S);
    chassisPivot.add(frontBulkhead, footboard, dashRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`dash_post_${tag}`, [sgn * L.halfBedW * 0.82, L.bedFloorY + 0.16 * S, L.halfBedL + 0.24 * S], [sgn * L.halfBedW * 0.82, L.bedFloorY + 0.44 * S, L.halfBedL + 0.28 * S], 0.018 * S, matIron, {
            radialSeg: 6, parent: chassisPivot
        });
        const stirrup = makeMesh(`step_stirrup_${tag}`, makeRecessedPanel(0.06 * S, 0.16 * S, 0.24 * S, 0.022 * S, 0.03 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matIron);
        stirrup.position.set(sgn * (L.halfBedW + 0.04 * S), L.bedFloorY - 0.09 * S, L.halfBedL - 0.14 * S);
        chassisPivot.add(stirrup);
    }

    const seatZ = L.halfBedL - 0.28 * S;
    const seatBox = makeMesh('driver_seat_box', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.84, 0.34 * S, 0.42 * S, 0.014 * S, 2, 2.5)), matDarkWood);
    seatBox.position.set(0, L.bedFloorY + 0.21 * S, seatZ);
    const seatCushion = markNamedPart(makeMesh('driver_seat_cushion', makeRoundedBox(L.bedW * 0.82, 0.11 * S, 0.40 * S, 0.032 * S, 2, 2.3), matLeather));
    seatCushion.position.set(0, L.bedFloorY + 0.42 * S, seatZ);
    const seatBack = makeMesh('driver_seat_backrest', makeRoundedBox(L.bedW * 0.82, 0.26 * S, 0.075 * S, 0.022 * S, 2, 2.4), matLeather);
    seatBack.position.set(0, L.bedFloorY + 0.59 * S, seatZ - 0.18 * S);
    seatBack.rotation.x = -0.14;
    const seatClasp = makeMesh('seat_box_clasp', makeRoundedBox(0.09 * S, 0.08 * S, 0.032 * S, 0.006 * S, 1, 2.5), matBrass);
    seatClasp.position.set(0, L.bedFloorY + 0.26 * S, seatZ + 0.215 * S);
    chassisPivot.add(seatBox, seatCushion, seatBack, seatClasp);

    // 5. Hinged Rear Tailgate (Negative X opens outward/downward toward -Z)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY + 0.02 * S, -L.halfBedL + 0.02 * S], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * (Math.PI * 0.52), 0, 0] });
    const tailgatePanel = makeMesh('tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - L.wallThick * 1.9, L.wallH * 0.88, L.wallThick * 0.92, 0.012 * S, 2, 2.5)), matWood);
    tailgatePanel.position.set(0, L.wallH * 0.44, 0);
    const tailgateRail = makeMesh('tailgate_top_rail', makeRoundedBox(L.bedW - L.wallThick * 1.8, 0.056 * S, L.wallThick * 1.15, 0.010 * S, 1, 2.5), matDarkWood);
    tailgateRail.position.set(0, L.wallH * 0.88, 0);
    tailgateOffset.add(tailgatePanel, tailgateRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strap = makeMesh(`tailgate_hinge_${tag}`, makeRoundedBox(0.058 * S, L.wallH * 0.72, 0.022 * S, 0.005 * S, 1, 2.4), matIron);
        strap.position.set(sgn * (L.halfBedW * 0.56), L.wallH * 0.36, -L.wallThick * 0.50);
        const latch = makeMesh(`tailgate_latch_${tag}`, makeRoundedBox(0.048 * S, 0.095 * S, 0.036 * S, 0.006 * S, 1, 2.4), matBrass);
        latch.position.set(sgn * (L.halfBedW * 0.80), L.wallH * 0.76, -L.wallThick * 0.52);
        tailgateOffset.add(strap, latch);
    }
    const rearPlaque = makeMesh('rear_manifest_plaque', makeRoundedBox(0.54 * S, 0.20 * S, 0.022 * S, 0.005 * S, 1, 2.5), matDarkWood);
    rearPlaque.position.set(0, L.wallH * 0.48, -L.wallThick * 0.52);
    tailgateOffset.add(rearPlaque);
    mountSurfaceDecal('rear_manifest_decal', rearPlaque, matRearTagDecal, [0.48 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: tailgateOffset
    });

    // 6. Arched Bentwood Hoops & Scalloped Canvas Canopy (Structure Toggle)
    if (L.hasCanopy) {
        const canopyGroup = markNamedPart(makeGroup('canopy_assembly'));
        const bowCount = 5;
        const bowZList = [];
        for (let i = 0; i < bowCount; i++) {
            const zBow = -L.halfBedL + 0.14 * S + (i / (bowCount - 1)) * (L.bedL - 0.28 * S);
            bowZList.push(zBow);
            const bowPts = [];
            const segs = 12;
            const bowW = L.halfBedW - 0.02 * S;
            for (let k = 0; k <= segs; k++) {
                const ang = Math.PI * (k / segs);
                const x = Math.cos(ang) * bowW;
                const y = wallTopY + Math.sin(ang) * (L.canopyArchH - 0.03 * S);
                bowPts.push([x, y, zBow]);
            }
            const bowGeo = makeTaperedTube(bowPts, 0.024 * S, 16, 6, { capEnds: true });
            canopyGroup.add(makeMesh(`canopy_bow_${i}`, bowGeo, matDarkWood));
            bowGeo.dispose();
        }

        // Closed double-walled arch profile for thick canvas tarp (zero DoubleSide needed)
        const archSegs = 16;
        const archOuter = [];
        const archInner = [];
        const baseHalfW = L.halfBedW + 0.035 * S;
        const tarpThick = 0.028 * S;
        for (let k = 0; k <= archSegs; k++) {
            const ang = Math.PI * (k / archSegs);
            const ox = Math.cos(ang) * baseHalfW;
            const oy = Math.sin(ang) * L.canopyArchH;
            archOuter.push([ox, oy]);
        }
        for (let k = archSegs; k >= 0; k--) {
            const ang = Math.PI * (k / archSegs);
            const ix = Math.cos(ang) * (baseHalfW - tarpThick);
            const iy = Math.sin(ang) * (L.canopyArchH - tarpThick);
            archInner.push([ix, iy]);
        }
        const archProfile = [...archOuter, ...archInner];

        const canopyZStart = -L.halfBedL - 0.10 * S;
        const canopyZEnd = L.halfBedL + 0.08 * S;
        const stationCount = 13;
        const canopyPath = [];
        const canopyStations = [];
        for (let i = 0; i < stationCount; i++) {
            const t = i / (stationCount - 1);
            const z = canopyZStart + t * (canopyZEnd - canopyZStart);
            // Subtle rib-scallop swell at bows + classic flared Conestoga front/rear brow
            const endFlare = (t === 0 || t === 1) ? 1.045 : 1.0;
            const ribWave = Math.cos(t * Math.PI * 8) * 0.018;
            const scX = endFlare + ribWave;
            const scY = (t === 0 || t === 1 ? 1.055 : 1.0) + ribWave;
            canopyPath.push([0, wallTopY - 0.04 * S, z]);
            canopyStations.push({ t, profile: archProfile, scaleX: scX, scaleY: scY });
        }
        const tarpGeo = makeLoftSurface(canopyPath, canopyStations, {
            tubularSeg: 24, radialSeg: archProfile.length, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        canopyGroup.add(markNamedPart(makeMesh('canopy_canvas_tarp', tarpGeo, matCanvas)));
        tarpGeo.dispose();

        // Rolled rear canvas curtain tied above rear opening
        const rearRollGeo = makeLatheProfile([
            [0, -L.halfBedW * 0.78],
            [0.085 * S, -L.halfBedW * 0.78],
            [0.098 * S, 0],
            [0.085 * S, L.halfBedW * 0.78],
            [0, L.halfBedW * 0.78]
        ], 12);
        rearRollGeo.rotateZ(Math.PI * 0.5);
        const rearRoll = makeMesh('canopy_rear_flap_roll', rearRollGeo, matCanvas);
        rearRoll.position.set(0, wallTopY + L.canopyArchH * 0.78, -L.halfBedL - 0.02 * S);
        canopyGroup.add(rearRoll);
        rearRollGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strap = makeMesh(`rear_roll_strap_${tag}`, makeRoundedBox(0.042 * S, 0.21 * S, 0.21 * S, 0.016 * S, 1, 2.4), matLeather);
            strap.position.set(sgn * L.halfBedW * 0.42, wallTopY + L.canopyArchH * 0.78, -L.halfBedL - 0.02 * S);
            canopyGroup.add(strap);

            // Side lashing ropes tying canvas hem to sideboard cleats
            for (let i = 0; i < 4; i++) {
                const zRope = -L.halfBedL + 0.34 * S + (i / 3) * (L.bedL - 0.68 * S);
                makeStrutBetween(
                    `canopy_lash_${tag}_${i}`,
                    [sgn * (L.halfBedW + 0.032 * S), wallTopY - 0.02 * S, zRope],
                    [sgn * (L.halfBedW + 0.018 * S), wallTopY - 0.28 * S, zRope + 0.04 * S],
                    0.011 * S,
                    matLeather,
                    { radialSeg: 5, parent: canopyGroup }
                );
            }
        }
        chassisPivot.add(canopyGroup);
    }

    // 7. Interior Supply Cargo (Crates, Oak Barrels, Grain Sacks)
    const cargoFloorY = L.bedFloorY + 0.042 * S;
    const crateSpecs = [
        { name: 'supply_crate_a', w: 0.56 * S, h: 0.46 * S, d: 0.56 * S, x: 0.30 * S, z: -0.22 * S, ry: 0.05 },
        { name: 'supply_crate_b', w: 0.50 * S, h: 0.42 * S, d: 0.52 * S, x: -0.32 * S, z: -0.78 * S, ry: -0.07 },
        { name: 'supply_crate_c', w: 0.44 * S, h: 0.34 * S, d: 0.44 * S, x: 0.28 * S, z: -0.20 * S, yOff: 0.46 * S, ry: 0.14 }
    ];
    for (const cs of crateSpecs) {
        const yPos = cargoFloorY + (cs.yOff || 0) + cs.h * 0.5;
        const crate = makeMesh(cs.name, bakeConvexEdgeHighlight(makeRoundedBox(cs.w, cs.h, cs.d, 0.018 * S, 2, 2.5)), matWood);
        crate.position.set(cs.x, yPos, cs.z);
        crate.rotation.y = cs.ry;
        const band = makeMesh(`${cs.name}_band`, makeRoundedBox(cs.w + 0.016 * S, 0.048 * S, cs.d + 0.016 * S, 0.008 * S, 1, 2.5), matIron);
        band.position.set(cs.x, yPos, cs.z);
        band.rotation.y = cs.ry;
        chassisPivot.add(crate, band);
    }

    buildOakBarrel('cargo_barrel_a', chassisPivot, [-0.34 * S, cargoFloorY, -0.08 * S], 0.24 * S, 0.62 * S, 0.2);
    buildOakBarrel('cargo_barrel_b', chassisPivot, [0.34 * S, cargoFloorY, -0.88 * S], 0.22 * S, 0.56 * S, -0.3);

    const sackCoords = [
        [0.02 * S, cargoFloorY + 0.14 * S, -0.62 * S, 0.24 * S, 0.16 * S, 0.34 * S, 0.18],
        [-0.08 * S, cargoFloorY + 0.34 * S, -0.56 * S, 0.22 * S, 0.15 * S, 0.30 * S, -0.22],
        [0.26 * S, cargoFloorY + 0.14 * S, 0.36 * S, 0.25 * S, 0.16 * S, 0.32 * S, 0.08]
    ];
    for (const [idx, sc] of sackCoords.entries()) {
        const sackGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: sc[3], scaleY: sc[4], scaleZ: sc[5], seed: 19 + idx * 7 });
        const sack = makeMesh(`grain_sack_${idx}`, sackGeo, matBurlap);
        sack.position.set(sc[0], sc[1], sc[2]);
        sack.rotation.y = sc[6] + (rand() - 0.5) * 0.08;
        chassisPivot.add(sack);
        sackGeo.dispose();
    }

    // 8. Macro Asymmetric Focal Gear: Left Water Cask (+X) & Right Spare Wheel + Hanging Brass Lantern (-X)
    const caskGroup = buildOakBarrel('side_water_cask', chassisPivot, [L.halfBedW + 0.19 * S, wallCenterY - 0.02 * S, -0.58 * S], 0.18 * S, 0.46 * S, 0);
    caskGroup.rotation.x = Math.PI * 0.5;
    caskGroup.position.z = -0.81 * S;
    const spigot = makeMesh('water_cask_spigot', makeRoundedBox(0.042 * S, 0.042 * S, 0.095 * S, 0.008 * S, 1, 2.5), matBrass);
    spigot.position.set(L.halfBedW + 0.19 * S, wallCenterY - 0.04 * S, -0.84 * S);
    chassisPivot.add(spigot);
    for (const zOff of [-0.46 * S, -0.70 * S]) {
        makeStrutBetween(`cask_cradle_${zOff > -0.58 * S ? 'a' : 'b'}`, [L.halfBedW - 0.02 * S, wallCenterY - 0.14 * S, zOff], [L.halfBedW + 0.24 * S, wallCenterY - 0.14 * S, zOff], 0.020 * S, matIron, {
            radialSeg: 6, parent: chassisPivot
        });
    }

    // Right side (-X): Mounted spare wheel on iron side carrier
    const spareCarrier = makeMesh('spare_wheel_carrier', makeRoundedBox(0.18 * S, 0.062 * S, 0.062 * S, 0.010 * S, 1, 2.5), matIron);
    spareCarrier.position.set(-L.halfBedW - 0.06 * S, wallCenterY + 0.04 * S, -0.56 * S);
    chassisPivot.add(spareCarrier);
    const spareHolder = makeGroup('spare_wheel_mount');
    spareHolder.position.set(-L.halfBedW - 0.12 * S, wallCenterY + 0.04 * S, -0.56 * S);
    chassisPivot.add(spareHolder);
    buildSpokedWheel('spare_wheel', spareHolder, L.rWheelFront * 0.86, L.wheelW * 0.85, 8);

    // Right front corner (-X, +Z): Hanging Brass Storm Lantern with swaying pivot
    const lanternArmBase = [-(L.halfBedW + 0.01 * S), wallTopY - 0.04 * S, L.halfBedL - 0.06 * S];
    const lanternHookPos = [-(L.halfBedW + 0.19 * S), wallTopY + 0.14 * S, L.halfBedL + 0.06 * S];
    makeStrutBetween('lantern_bracket_arm', lanternArmBase, lanternHookPos, 0.016 * S, matIron, { radialSeg: 6, parent: chassisPivot });
    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', chassisPivot, lanternHookPos, {
        role: 'hanging_lantern', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-22, 22] }
    }));
    const lanternCapGeo = makeLatheProfile([
        [0, -0.02 * S],
        [0.095 * S, -0.05 * S],
        [0.055 * S, -0.01 * S],
        [0.032 * S, 0.01 * S],
        [0, 0.01 * S]
    ], 10);
    const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.y = -0.04 * S;
    lanternCapGeo.dispose();
    const lanternBase = makeMesh('lantern_base', makeRoundedBox(0.14 * S, 0.045 * S, 0.14 * S, 0.014 * S, 1, 2.5), matBrass);
    lanternBase.position.y = -0.26 * S;
    const lanternGlassGeo = makeLatheProfile([
        [0, -0.24 * S],
        [0.062 * S, -0.24 * S],
        [0.072 * S, -0.15 * S],
        [0.056 * S, -0.07 * S],
        [0, -0.07 * S]
    ], 12);
    const lanternGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlassGeo.dispose();
    const lanternFlame = makeMesh('lantern_flame_core', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleY: 1.45, amp: 0.08 }), matLantern, false);
    lanternFlame.position.y = -0.16 * S;
    lanternPivot.add(lanternCap, lanternBase, lanternGlass, lanternFlame);
    for (const [cx, cz] of [[0.064 * S, 0.064 * S], [-0.064 * S, 0.064 * S], [0.064 * S, -0.064 * S], [-0.064 * S, -0.064 * S]]) {
        makeStrutBetween(`lantern_cage_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`, [cx, -0.07 * S, cz], [cx, -0.25 * S, cz], 0.007 * S, matBrass, {
            radialSeg: 5, parent: lanternPivot
        });
    }

    // Rear left (+X, -Z) small red-amber trail marker lamp for back_34 night visibility
    const rearLampHouse = makeMesh('rear_marker_lamp', makeRoundedBox(0.10 * S, 0.14 * S, 0.10 * S, 0.014 * S, 1, 2.5), matIron);
    rearLampHouse.position.set(L.halfBedW - 0.10 * S, L.bedFloorY - 0.02 * S, -L.halfBedL - 0.04 * S);
    const rearLampLens = makeMesh('rear_marker_lens', makeRoundedBox(0.064 * S, 0.088 * S, 0.024 * S, 0.008 * S, 1, 2.5), matLantern, false);
    rearLampLens.position.set(L.halfBedW - 0.10 * S, L.bedFloorY - 0.02 * S, -L.halfBedL - 0.085 * S);
    chassisPivot.add(rearLampHouse, rearLampLens);

    // 9. Four Articulated Spoked Wheels (Front Steerable + Rear Heavy Load)
    const axleDefs = [
        { tag: 'f', z: L.frontAxleZ, rW: L.rWheelFront, canSteer: true, spokes: 8 },
        { tag: 'r', z: L.rearAxleZ, rW: L.rWheelRear, canSteer: false, spokes: 10 }
    ];
    for (const ax of axleDefs) {
        makeStrutBetween(`axle_beam_${ax.tag}`, [-L.trackHalfW, ax.rW, ax.z], [L.trackHalfW, ax.rW, ax.z], 0.046 * S, matDarkWood, {
            radialSeg: 8, parent: chassisPivot
        });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const steerHost = ax.canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${ax.tag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, ax.rW, ax.z], {
                    role: 'wheel_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
                }))
                : chassisPivot;
            const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${ax.tag}${side}_pivot`, steerHost, ax.canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, ax.rW, ax.z], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildSpokedWheel(`wheel_${ax.tag}${side}`, wheelPivot, ax.rW, L.wheelW, ax.spokes);
        }
    }

    // 10. Strongly-Bound Sockets & Analytical Physics Colliders
    addSocket('driver_seat', chassisPivot, [0, L.bedFloorY + 0.48 * S, seatZ], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('hitch_anchor', hitchTonguePivot, [0, 0, L.tongueLen], [0, 0, 0], {
        accepts: ['reins_anchor']
    });
    addSocket('cargo_slot_1', chassisPivot, [0, cargoFloorY, -0.18 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('lantern_fx', lanternPivot, [0, -0.16 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider(chassisPivot, { name: 'col_wagon_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(hitchTonguePivot, { name: 'col_wagon_tongue', type: 'box', parentNode: hitchTonguePivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheelRear.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}