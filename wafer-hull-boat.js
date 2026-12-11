// Asset: wafer_hull_boat | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Fairytale crispy layered wafer-biscuit paddleboat with recessed cockpit, twin side wafer paddlewheels, hinged bow picnic hatch, stern rudder, helm wheel, and optional wafer-roll sail rig.
// Controls: colorway, accentColor, hullLength, hasSailRig, openAmount, nightMode, scale.

export const meta = {
    id: 'wafer_hull_boat',
    name: 'Wafer Hull Boat',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'watercraft_paddleboat', 'openable_hatch'],
    sceneTags: ['boat', 'watercraft', 'wafer', 'paddleboat', 'candy', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanilla_choco', options: ['vanilla_choco', 'strawberry_cream', 'matcha_caramel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 3.9, min: 3.4, max: 4.4, step: 0.2 },
        hasSailRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanilla Choco Clipper', values: { colorway: 'vanilla_choco', accentColor: '', hullLength: 3.9, hasSailRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Berry Skiff', values: { colorway: 'strawberry_cream', accentColor: '', hullLength: 3.4, hasSailRig: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Wafer Yacht', values: { colorway: 'vanilla_choco', accentColor: '', hullLength: 4.4, hasSailRig: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Matcha Ferry', values: { colorway: 'matcha_caramel', accentColor: '#FF9E2C', hullLength: 3.9, hasSailRig: true, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Deck Runabout', values: { colorway: 'strawberry_cream', accentColor: '#FF3B6B', hullLength: 4.0, hasSailRig: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['candy_canal_dock', 'caramel_buoy_beacon', 'gingerbread_boathouse', 'biscuit_ferry_captain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeFuselageCockpitSection, makeLoftSurface, makeTaperedTube, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanilla_choco', 'strawberry_cream', 'matcha_caramel'], 'vanilla_choco');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.4, 4.4, 3.9);
    const hasSailRig = options.hasSailRig !== undefined ? Boolean(options.hasSailRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasSailRig, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanilla_choco: {
            wafer: '#D9A45B', waferDark: '#B87F3A', cream: '#FFF6E5', choco: '#5A331C',
            cloth: '#C93B4B', wood: '#9C6B3F', brass: '#D4A24C', light: '#FF9E2C'
        },
        strawberry_cream: {
            wafer: '#E2AF72', waferDark: '#C48A4E', cream: '#FFD6E0', choco: '#6E3629',
            cloth: '#2F6FD6', wood: '#A47245', brass: '#D9AD5B', light: '#FF3B6B'
        },
        matcha_caramel: {
            wafer: '#C89B58', waferDark: '#A07436', cream: '#DDF0C6', choco: '#3E2A1E',
            cloth: '#3B8C5A', wood: '#8B5E38', brass: '#D4A24C', light: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vanilla_choco;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beam: 1.76 * S,
        halfBeam: 0.88 * S,
        keelY: 0.04 * S,
        chineY: 0.34 * S,
        floorY: 0.24 * S,
        gunwaleY: 0.84 * S,
        cockpitFrontZ: hullLength * 0.20 * S,
        cockpitRearZ: -hullLength * 0.32 * S,
        wallThick: 0.14 * S,
        paddleZ: -0.26 * S,
        paddleY: 0.44 * S,
        paddleX: 1.05 * S,
        rPaddle: 0.39 * S,
        paddleW: 0.26 * S,
        rudderY: 0.38 * S,
        rudderZ: -hullLength * 0.5 * S - 0.05 * S,
        helmZ: -0.02 * S,
        helmY: 0.94 * S,
        rHelm: 0.21 * S,
        rMast: 0.052 * S,
        mastZ: 0.48 * S,
        mastH: 2.38 * S,
        rBuoy: 0.20 * S,
        rLantern: 0.095 * S,
        hatchZ: hullLength * 0.31 * S,
        hasSailRig
    });

    const matWafer = makeMat('mat_wafer_hull', 'primary_surface', {
        color: pal.wafer, roughness: 0.78, metalness: 0.02, microKind: 'cork'
    });
    const matWaferDark = makeMat('mat_wafer_trim', 'primary_surface', {
        color: pal.waferDark, roughness: 0.74, metalness: 0.02, microKind: 'cork'
    });
    const matCream = makeMat('mat_wafer_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.44, metalness: 0.02
    });
    const matChoco = makeMat('mat_choco_glaze', 'secondary_trim', {
        color: pal.choco, roughness: 0.32, metalness: 0.06, hdrClearcoat: 0.50
    });
    const matWood = makeMat('mat_deck_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_marine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPaddle = makeMat('mat_paddle_wafer', 'primary_surface', {
        color: pal.waferDark, roughness: 0.74, metalness: 0.02, microKind: 'cork', aoAxis: 'radial_x'
    });
    const matPaddleHub = makeMat('mat_paddle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matCloth = makeMat('mat_sail_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRope = makeMat('mat_mooring_rope', 'cloth_accent', {
        color: '#E2C285', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF3B5C', roughness: 0.14, metalness: 0.04,
        emissive: '#FF3B5C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF3B5C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B5C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#2EE87A', roughness: 0.14, metalness: 0.04,
        emissive: '#2EE87A', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#2EE87A', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE87A', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matWaferGridDecal = makeCanvasDecal('decal_wafer_grid', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(110, 62, 24, 0.52)';
        ctx.lineWidth = 7;
        const step = 40;
        for (let x = -h; x < w + h; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + h, h); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(x + h, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(255, 244, 218, 0.34)';
        ctx.lineWidth = 3;
        for (let x = -h + 5; x < w + h; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + h, h); ctx.stroke();
        }
    }, { width: 512, height: 256, roughness: 0.76, metalness: 0.02, transparent: true, alphaTest: 0.12 });

    const matTransomDecal = makeCanvasDecal('decal_transom_name', (ctx, w, h) => {
        ctx.fillStyle = '#4A2814';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('S.S. WAFER', w * 0.5, h * 0.44, w - 64);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('PORT SUGAR · NO. 07', w * 0.5, h * 0.74, w - 80);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14, transparent: false });

    const matCompassDecal = makeCanvasDecal('decal_compass_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const r0 = i % 4 === 0 ? r * 0.66 : r * 0.80;
            ctx.strokeStyle = i === 0 ? '#C93B4B' : '#3A414A';
            ctx.lineWidth = i % 4 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92);
            ctx.stroke();
        }
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath(); ctx.moveTo(cx, cy - r * 0.58); ctx.lineTo(cx - 14, cy); ctx.lineTo(cx + 14, cy); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#2E3440';
        ctx.beginPath(); ctx.moveTo(cx, cy + r * 0.52); ctx.lineTo(cx - 12, cy); ctx.lineTo(cx + 12, cy); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#3A414A';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', cx, cy - r * 0.72, 40);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05, dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.05, nightEmissive: lightHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanilla_choco;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_wafer_hull) matByName.mat_wafer_hull.color.set(p.wafer);
        if (matByName.mat_wafer_trim) matByName.mat_wafer_trim.color.set(p.waferDark);
        if (matByName.mat_paddle_wafer) matByName.mat_paddle_wafer.color.set(p.waferDark);
        if (matByName.mat_wafer_cream) matByName.mat_wafer_cream.color.set(p.cream);
        if (matByName.mat_choco_glaze) matByName.mat_choco_glaze.color.set(p.choco);
        if (matByName.mat_sail_cloth) matByName.mat_sail_cloth.color.set(p.cloth);
        if (matByName.mat_deck_wood) matByName.mat_deck_wood.color.set(p.wood);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(lx);
            setDayEmissive(matByName.mat_lantern_glow, lx, 0.35);
            setNightEmissive(matByName.mat_lantern_glow, lx, 1.65);
        }
        if (matByName.decal_compass_dial) {
            setNightEmissive(matByName.decal_compass_dial, lx, 0.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // ---- 1. Primary Layered Wafer Boat Hull (Open-Cockpit Loft + Keel + Cream Seam + Choco Gunwales) ----
    const hullZ = [
        -L.halfL,
        -L.halfL + 0.14 * S,
        L.cockpitRearZ - 0.08 * S,
        L.cockpitRearZ,
        -0.12 * S,
        0.28 * S,
        L.cockpitFrontZ,
        L.cockpitFrontZ + 0.08 * S,
        L.halfL - 0.42 * S,
        L.halfL
    ];
    const hullPath = hullZ.map((z) => [0, 0, z]);
    const hullW = [
        L.halfBeam * 0.72,
        L.halfBeam * 0.78,
        L.halfBeam * 0.88,
        L.halfBeam * 0.90,
        L.halfBeam * 1.00,
        L.halfBeam * 0.98,
        L.halfBeam * 0.86,
        L.halfBeam * 0.82,
        L.halfBeam * 0.48,
        0.08 * S
    ];
    const hullTopY = [
        L.gunwaleY + 0.04 * S,
        L.gunwaleY + 0.03 * S,
        L.gunwaleY,
        L.gunwaleY,
        L.gunwaleY - 0.03 * S,
        L.gunwaleY,
        L.gunwaleY + 0.04 * S,
        L.gunwaleY + 0.05 * S,
        L.gunwaleY + 0.12 * S,
        L.gunwaleY + 0.20 * S
    ];
    const hullBellyY = [
        L.keelY + 0.14 * S,
        L.keelY + 0.09 * S,
        L.keelY + 0.03 * S,
        L.keelY + 0.02 * S,
        L.keelY,
        L.keelY,
        L.keelY + 0.03 * S,
        L.keelY + 0.05 * S,
        L.keelY + 0.18 * S,
        L.gunwaleY - 0.08 * S
    ];
    const hullStations = hullZ.map((z, idx) => {
        const isOpen = idx >= 3 && idx <= 6;
        const hw = hullW[idx];
        const ty = hullTopY[idx];
        const by = hullBellyY[idx];
        const t = (z + L.halfL) / L.length;
        const profile = makeFuselageCockpitSection(
            hw, ty, isOpen ? L.floorY : ty, by, Math.max(0.04 * S, hw - L.wallThick),
            {
                closed: !isOpen,
                crownY: ty + 0.025 * S,
                chineY: by + (ty - by) * 0.36,
                bellyWidthRatio: idx === hullZ.length - 1 ? 0.35 : 0.62
            }
        );
        return { t, profile };
    });

    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 30, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const hullMesh = markNamedPart(makeMesh('wafer_hull_main', hullGeo, matWafer));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const keelSkeg = makeMesh('hull_keel_skeg', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, L.length * 0.72, 0.024 * S, 2, 2.4)), matChoco);
    keelSkeg.position.set(0, 0.06 * S, -0.06 * S);
    chassisPivot.add(keelSkeg);

    // Cream filling horizontal sandwich layer + chocolate gunwale rails along both flanks
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const creamPts = hullZ.map((z, i) => [
            sgn * (hullW[i] + 0.016 * S),
            hullBellyY[i] + (hullTopY[i] - hullBellyY[i]) * 0.54,
            z
        ]);
        const creamGeo = makeTaperedTube(creamPts, 0.044 * S, 22, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`wafer_cream_seam_${tag}`, creamGeo, matCream));
        creamGeo.dispose();

        const railPts = hullZ.map((z, i) => [
            sgn * Math.max(0.05 * S, hullW[i] - 0.03 * S),
            hullTopY[i] + 0.022 * S,
            z
        ]);
        const railGeo = makeTaperedTube(railPts, 0.052 * S, 22, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        chassisPivot.add(makeMesh(`choco_gunwale_${tag}`, railGeo, matChoco));
        railGeo.dispose();
    }

    const bowCap = makeMesh('bow_choco_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.34 * S, 0.34 * S, 0.05 * S, 2, 2.3, 0.85)), matChoco);
    bowCap.position.set(0, L.gunwaleY + 0.02 * S, L.halfL - 0.08 * S);
    bowCap.rotation.x = 0.32;
    const bowCreamSwirl = makeMesh('bow_cream_medallion', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.10 * S, 0.04 * S], [0.06 * S, 0.08 * S], [0, 0.09 * S]], 12), matCream);
    bowCreamSwirl.rotation.x = Math.PI * 0.5;
    bowCreamSwirl.position.set(0, L.gunwaleY + 0.06 * S, L.halfL + 0.07 * S);
    const sternCap = makeMesh('stern_transom_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.halfBeam * 1.46, 0.09 * S, 0.14 * S, 0.022 * S, 2, 2.4)), matChoco);
    sternCap.position.set(0, L.gunwaleY + 0.06 * S, -L.halfL + 0.02 * S);
    chassisPivot.add(bowCap, bowCreamSwirl, sternCap);

    // Hull wafer waffle-grid side decals + stern nameplate
    mountSurfaceDecal('decal_wafer_l', hullMesh, matWaferGridDecal, [1.55 * S, 0.36 * S], {
        face: '+x', offsetUV: [0.02 * S, 0.04 * S], surfaceOffset: 0.006, conformToSurface: 'auto', clampToHost: true, parent: chassisPivot
    });
    mountSurfaceDecal('decal_wafer_r', hullMesh, matWaferGridDecal, [1.55 * S, 0.36 * S], {
        face: '-x', offsetUV: [-0.02 * S, 0.04 * S], surfaceOffset: 0.006, conformToSurface: 'auto', clampToHost: true, parent: chassisPivot
    });
    mountSurfaceDecal('decal_stern_plate', hullMesh, matTransomDecal, [0.76 * S, 0.28 * S], {
        face: '-z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.006, conformToSurface: 'auto', clampToHost: true, parent: chassisPivot
    });

    // ---- 2. Recessed Cockpit Interior, Benches, Helm Console & Spoked Steering Wheel ----
    const cockpitLen = L.cockpitFrontZ - L.cockpitRearZ;
    const cockpitCenterZ = (L.cockpitFrontZ + L.cockpitRearZ) * 0.5;
    const deckFloor = makeMesh('cockpit_deck_floor', makeRoundedBox(L.beam * 0.72, 0.045 * S, cockpitLen * 0.94, 0.012 * S, 2, 2.5), matWood);
    deckFloor.position.set(0, L.floorY + 0.02 * S, cockpitCenterZ);
    chassisPivot.add(deckFloor);

    for (const [idx, xOff] of [-0.36 * S, 0, 0.36 * S].entries()) {
        const rib = makeMesh(`deck_plank_strip_${idx + 1}`, makeRoundedBox(0.055 * S, 0.022 * S, cockpitLen * 0.88, 0.006 * S, 1, 2.5), matWaferDark);
        rib.position.set(xOff, L.floorY + 0.044 * S, cockpitCenterZ);
        chassisPivot.add(rib);
    }

    // Rear helm thwart bench + cream cushion
    const helmSeatZ = L.cockpitRearZ + 0.42 * S;
    const rearBench = makeMesh('rear_helm_bench', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.78, 0.11 * S, 0.46 * S, 0.024 * S, 2, 2.4)), matWood);
    rearBench.position.set(0, L.floorY + 0.30 * S, helmSeatZ);
    const rearCushion = makeMesh('rear_cream_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.66, 0.085 * S, 0.38 * S, 0.032 * S, 2, 2.2)), matCream);
    rearCushion.position.set(0, L.floorY + 0.38 * S, helmSeatZ);
    const rearBackrest = makeMesh('rear_seat_backrest', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.66, 0.24 * S, 0.095 * S, 0.028 * S, 2, 2.3)), matCloth);
    rearBackrest.position.set(0, L.floorY + 0.52 * S, helmSeatZ - 0.19 * S);
    rearBackrest.rotation.x = -0.14;
    chassisPivot.add(rearBench, rearCushion, rearBackrest);

    // Front passenger thwart bench + cream cushion
    const frontSeatZ = L.cockpitFrontZ - 0.34 * S;
    const frontBench = makeMesh('front_passenger_bench', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.74, 0.10 * S, 0.40 * S, 0.022 * S, 2, 2.4)), matWood);
    frontBench.position.set(0, L.floorY + 0.28 * S, frontSeatZ);
    const frontCushion = makeMesh('front_cream_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.60, 0.075 * S, 0.32 * S, 0.028 * S, 2, 2.2)), matCream);
    frontCushion.position.set(0, L.floorY + 0.35 * S, frontSeatZ);
    chassisPivot.add(frontBench, frontCushion);

    // Helm console pedestal + brass compass + rotating ship wheel
    const helmConsole = makeMesh('helm_console', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.68 * S, 0.32 * S, 0.04 * S, 2, 2.4, 0.86)), matChoco);
    helmConsole.position.set(0, L.floorY + 0.34 * S, L.helmZ + 0.12 * S);
    const compassBezel = makeMesh('compass_bezel', makeLatheProfile([[0, 0], [0.10 * S, 0], [0.10 * S, 0.055 * S], [0.086 * S, 0.06 * S], [0, 0.06 * S]], 16), matBrass);
    compassBezel.position.set(0, L.floorY + 0.675 * S, L.helmZ + 0.13 * S);
    const compassGlass = makeMesh('compass_glass', makeLatheProfile([[0, 0], [0.084 * S, 0], [0.08 * S, 0.025 * S], [0.04 * S, 0.042 * S], [0, 0.045 * S]], 14), matGlass, false);
    compassGlass.position.set(0, L.floorY + 0.725 * S, L.helmZ + 0.13 * S);
    chassisPivot.add(helmConsole, compassBezel, compassGlass);
    mountSurfaceDecal('decal_compass', compassBezel, matCompassDecal, [0.16 * S, 0.16 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: chassisPivot
    });

    const helmPivot = markNamedPart(mountPivotAtLocal('helm_pivot', chassisPivot, [0, L.helmY - 0.08 * S, L.helmZ - 0.08 * S], {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const helmHub = makeMesh('helm_wheel_hub', makeLatheProfile([[0, -0.05 * S], [0.048 * S, -0.05 * S], [0.048 * S, 0.05 * S], [0, 0.05 * S]], 12), matBrass);
    helmHub.rotation.x = Math.PI * 0.5;
    const helmRim = makeMesh('helm_wheel_rim', new THREE.TorusGeometry(L.rHelm, 0.024 * S, 8, 20), matWood);
    helmPivot.add(helmHub, helmRim);
    const spokeGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.012 * S, L.rHelm + 0.075 * S], [0.018 * S, L.rHelm + 0.085 * S], [0, L.rHelm + 0.095 * S]], 8);
    for (let i = 0; i < 6; i++) {
        const spoke = makeMesh(`helm_spoke_${i + 1}`, spokeGeo, matBrass);
        spoke.rotation.z = (i / 6) * Math.PI * 2;
        helmPivot.add(spoke);
    }
    spokeGeo.dispose();

    // ---- 3. Foredeck Recessed Storage Hatch (Controlled by openAmount) ----
    const hatchBin = makeMesh('foredeck_hatch_bin', makeRecessedPanel(0.54 * S, 0.16 * S, 0.44 * S, 0.045 * S, 0.11 * S, 0.014 * S, { upAxis: '+y' }), matWaferDark);
    hatchBin.position.set(0, L.gunwaleY + 0.04 * S, L.hatchZ);
    chassisPivot.add(hatchBin);

    const jarGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.076 * S, 0.08 * S], [0.052 * S, 0.105 * S], [0.058 * S, 0.125 * S], [0, 0.125 * S]], 12);
    for (const [idx, xOff] of [-0.11 * S, 0.11 * S].entries()) {
        const jar = makeMesh(`cargo_candy_jar_${idx + 1}`, jarGeo, idx === 0 ? matCloth : matCream);
        jar.position.set(xOff, L.gunwaleY + 0.01 * S, L.hatchZ);
        chassisPivot.add(jar);
    }
    jarGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0, L.gunwaleY + 0.12 * S, L.hatchZ - 0.21 * S], {
        role: 'storage_hatch', axes: ['x'], limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.25, 0, 0] });
    const hatchLid = makeMesh('foredeck_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.055 * S, 0.46 * S, 0.018 * S, 2, 2.4)), matChoco);
    hatchLid.position.set(0, 0.028 * S, 0.21 * S);
    const hatchHandle = makeMesh('foredeck_hatch_handle', makeRoundedBox(0.16 * S, 0.028 * S, 0.036 * S, 0.01 * S, 1, 2.5), matBrass);
    hatchHandle.position.set(0, 0.068 * S, 0.36 * S);
    hatchOffset.add(hatchLid, hatchHandle);
    for (const sgn of [-1, 1]) {
        const hinge = makeMesh(`hatch_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.032 * S, 0.05 * S, 0.008 * S, 1, 2.4), matBrass);
        hinge.position.set(sgn * 0.16 * S, L.gunwaleY + 0.12 * S, L.hatchZ - 0.21 * S);
        chassisPivot.add(hinge);
    }

    // ---- 4. Twin Side Wafer-Biscuit Paddlewheels (Articulated Roll Pivots + Splash Guards) ----
    makeStrutBetween('paddle_main_axle', [-L.paddleX - 0.16 * S, L.paddleY, L.paddleZ], [L.paddleX + 0.16 * S, L.paddleY, L.paddleZ], 0.042 * S, matBrass, { parent: chassisPivot });

    const guardGeo = new THREE.TorusGeometry(L.rPaddle + 0.095 * S, 0.065 * S, 8, 16, Math.PI);
    guardGeo.rotateY(Math.PI * 0.5);
    const paddleBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.paddleW, 0.13 * S, 0.034 * S, 0.009 * S, 1, 2.5));
    const rimRingGeo = new THREE.TorusGeometry(L.rPaddle * 0.78, 0.024 * S, 7, 18);
    rimRingGeo.rotateY(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([[0, -L.paddleW * 0.54], [0.11 * S, -L.paddleW * 0.54], [0.12 * S, 0], [0.11 * S, L.paddleW * 0.54], [0, L.paddleW * 0.54]], 12);
    hubGeo.rotateZ(-Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const guard = makeMesh(`paddlebox_guard_${side}`, guardGeo, matChoco);
        guard.position.set(sgn * L.paddleX, L.paddleY + 0.02 * S, L.paddleZ);
        chassisPivot.add(guard);

        makeStrutBetween(`paddle_brace_f_${side}`, [sgn * (L.halfBeam * 0.90), L.gunwaleY - 0.08 * S, L.paddleZ + 0.34 * S], [sgn * (L.paddleX + 0.14 * S), L.paddleY, L.paddleZ], 0.028 * S, matBrass, { parent: chassisPivot });
        makeStrutBetween(`paddle_brace_r_${side}`, [sgn * (L.halfBeam * 0.88), L.gunwaleY - 0.08 * S, L.paddleZ - 0.34 * S], [sgn * (L.paddleX + 0.14 * S), L.paddleY, L.paddleZ], 0.028 * S, matBrass, { parent: chassisPivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, chassisPivot, [sgn * L.paddleX, L.paddleY, L.paddleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 28, spinAxis: 'x' }
        }));
        wPivot.add(makeMesh(`paddle_hub_${side}`, hubGeo, matPaddleHub));
        for (const rOff of [-L.paddleW * 0.38, L.paddleW * 0.38]) {
            const rim = makeMesh(`paddle_rim_${side}_${rOff > 0 ? 'o' : 'i'}`, rimRingGeo, matPaddleHub);
            rim.position.x = rOff;
            wPivot.add(rim);
        }
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const blade = makeMesh(`paddle_blade_${side}_${i + 1}`, paddleBladeGeo, matPaddle);
            blade.position.set(0, Math.sin(ang) * (L.rPaddle - 0.065 * S), Math.cos(ang) * (L.rPaddle - 0.065 * S));
            blade.rotation.x = -ang;
            wPivot.add(blade);
        }
    }
    guardGeo.dispose();
    paddleBladeGeo.dispose();
    rimRingGeo.dispose();
    hubGeo.dispose();

    // ---- 5. Articulated Stern Rudder & Tiller ----
    const rudderBracket = makeMesh('rudder_pintle_bracket', makeRoundedBox(0.14 * S, 0.44 * S, 0.12 * S, 0.02 * S, 2, 2.4), matBrass);
    rudderBracket.position.set(0, L.rudderY + 0.14 * S, -L.halfL + 0.01 * S);
    chassisPivot.add(rudderBracket);

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.rudderY, L.rudderZ], {
        role: 'boat_rudder', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderPost = makeMesh('rudder_post', makeLatheProfile([[0, -0.24 * S], [0.032 * S, -0.24 * S], [0.032 * S, 0.56 * S], [0.044 * S, 0.58 * S], [0, 0.60 * S]], 10), matBrass);
    const rudderPts = [[0, 0.24 * S], [-0.30 * S, 0.18 * S], [-0.36 * S, -0.18 * S], [-0.08 * S, -0.26 * S], [0, -0.22 * S]];
    const rudderBladeGeo = makeBeveledExtrude(rudderPts, 0.055 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2 });
    const rudderBlade = makeMesh('rudder_blade', rudderBladeGeo, matChoco);
    const tillerArm = makeMesh('rudder_tiller_arm', makeRoundedBox(0.05 * S, 0.05 * S, 0.54 * S, 0.014 * S, 2, 2.4), matWood);
    tillerArm.position.set(0, 0.56 * S, 0.24 * S);
    const tillerGrip = makeMesh('rudder_tiller_grip', makeLatheProfile([[0, 0], [0.034 * S, 0], [0.038 * S, 0.09 * S], [0.028 * S, 0.13 * S], [0, 0.14 * S]], 10), matBrass);
    tillerGrip.rotation.x = Math.PI * 0.5;
    tillerGrip.position.set(0, 0.56 * S, 0.48 * S);
    rudderPivot.add(rudderPost, rudderBlade, tillerArm, tillerGrip);
    rudderBladeGeo.dispose();

    // ---- 6. Optional Wafer-Roll Mast & Striped Sail Rig (hasSailRig structure knob) ----
    if (L.hasSailRig) {
        const mastStep = makeMesh('mast_deck_collar', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.11 * S, 0.10 * S], [0.072 * S, 0.12 * S], [0, 0.12 * S]], 14), matBrass);
        mastStep.position.set(0, L.floorY + 0.03 * S, L.mastZ);
        const mastGeo = makeLatheProfile([[0, 0], [L.rMast * 1.15, 0], [L.rMast, L.mastH * 0.55], [L.rMast * 0.72, L.mastH], [0, L.mastH + 0.03 * S]], 14);
        const mastMesh = markNamedPart(makeMesh('wafer_roll_mast', mastGeo, matWaferDark));
        mastMesh.position.set(0, L.floorY + 0.06 * S, L.mastZ);
        const mastFinial = makeMesh('mast_cream_finial', makeLatheProfile([[0, 0], [0.065 * S, 0.03 * S], [0.072 * S, 0.08 * S], [0.032 * S, 0.14 * S], [0, 0.17 * S]], 12), matBrass);
        mastFinial.position.set(0, L.floorY + 0.06 * S + L.mastH, L.mastZ);
        chassisPivot.add(mastStep, mastMesh, mastFinial);
        mastGeo.dispose();

        const yardTopY = L.floorY + L.mastH * 0.86;
        const boomY = L.floorY + L.mastH * 0.36;
        const yardGeo = makeLatheProfile([[0, -0.78 * S], [0.034 * S, -0.76 * S], [0.042 * S, 0], [0.034 * S, 0.76 * S], [0, 0.78 * S]], 10);
        yardGeo.rotateZ(-Math.PI * 0.5);
        const upperYard = makeMesh('sail_upper_yard', yardGeo, matChoco);
        upperYard.position.set(0, yardTopY, L.mastZ + 0.05 * S);
        const lowerBoom = makeMesh('sail_lower_boom', yardGeo, matChoco);
        lowerBoom.position.set(0, boomY, L.mastZ + 0.05 * S);
        lowerBoom.scale.set(1.12, 1, 1);
        chassisPivot.add(upperYard, lowerBoom);
        yardGeo.dispose();

        const sailH = yardTopY - boomY;
        const sailGeo = makeSubdividedSheet(1.52 * S, sailH, 0.022 * S, {
            segX: 8, segY: 8, topWidthRatio: 0.86, bottomWidthRatio: 1.0,
            curveZ: 0.24 * S, pleatAmp: 0.016 * S, pleatCount: 4, centered: true
        });
        const sailMesh = markNamedPart(makeMesh('wafer_boat_sail', sailGeo, matCloth));
        sailMesh.position.set(0, (yardTopY + boomY) * 0.5, L.mastZ + 0.08 * S);
        chassisPivot.add(sailMesh);
        sailGeo.dispose();

        const pennantGeo = makeSubdividedSheet(0.56 * S, 0.18 * S, 0.014 * S, {
            segX: 6, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.2, curveZ: 0.06 * S, centered: false
        });
        const pennant = makeMesh('masthead_pennant', pennantGeo, matCream);
        pennant.rotation.y = Math.PI * 0.5;
        pennant.position.set(0, L.floorY + L.mastH * 0.94, L.mastZ);
        chassisPivot.add(pennant);
        pennantGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `mast_shroud_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.halfBeam * 0.84), L.gunwaleY + 0.01 * S, L.mastZ - 0.16 * S],
                [sgn * 0.04 * S, yardTopY + 0.06 * S, L.mastZ],
                0.014 * S, matRope, { embed: 0.02 * S, parent: chassisPivot }
            );
        }
    }

    // ---- 7. Macro Asymmetry & Storytelling Marine Details ----
    // Port (+X): Curved brass bow lantern davit + glowing caramel lantern + coiled mooring rope
    const davitBasePos = [L.halfBeam * 0.54, L.gunwaleY + 0.04 * S, L.halfL - 0.54 * S];
    const davitPts = [
        davitBasePos,
        [davitBasePos[0] + 0.06 * S, davitBasePos[1] + 0.34 * S, davitBasePos[2] + 0.06 * S],
        [davitBasePos[0] + 0.16 * S, davitBasePos[1] + 0.44 * S, davitBasePos[2] + 0.18 * S],
        [davitBasePos[0] + 0.22 * S, davitBasePos[1] + 0.36 * S, davitBasePos[2] + 0.24 * S]
    ];
    const davitGeo = makeTaperedTube(davitPts, 0.022 * S, 14, 8);
    chassisPivot.add(makeMesh('port_lantern_davit', davitGeo, matBrass));
    davitGeo.dispose();

    const lanX = davitPts[3][0];
    const lanY = davitPts[3][1] - 0.14 * S;
    const lanZ = davitPts[3][2];
    const lanCap = makeMesh('bow_lantern_cap', makeLatheProfile([[0, 0], [L.rLantern * 1.1, 0], [L.rLantern * 0.5, 0.07 * S], [0, 0.11 * S]], 10), matBrass);
    lanCap.position.set(lanX, lanY + 0.08 * S, lanZ);
    const lanBase = makeMesh('bow_lantern_base', makeLatheProfile([[0, 0], [L.rLantern * 0.9, 0], [L.rLantern * 0.95, 0.04 * S], [0, 0.04 * S]], 10), matBrass);
    lanBase.position.set(lanX, lanY - 0.09 * S, lanZ);
    const lanGlobe = makeMesh('bow_lantern_globe', makeLatheProfile([[0, -0.07 * S], [L.rLantern * 0.78, -0.06 * S], [L.rLantern * 0.92, 0], [L.rLantern * 0.78, 0.07 * S], [0, 0.08 * S]], 12), matGlass, false);
    lanGlobe.position.set(lanX, lanY, lanZ);
    const lanCore = makeMesh('bow_lantern_core', makeLatheProfile([[0, -0.045 * S], [L.rLantern * 0.44, -0.03 * S], [L.rLantern * 0.48, 0.01 * S], [0, 0.055 * S]], 10), matLanternGlow, false);
    lanCore.position.set(lanX, lanY, lanZ);
    chassisPivot.add(lanCap, lanBase, lanGlobe, lanCore);

    const ropeCoil = makeMesh('port_mooring_rope', new THREE.TorusGeometry(0.11 * S, 0.032 * S, 8, 16), matRope);
    ropeCoil.rotation.x = Math.PI * 0.5;
    ropeCoil.position.set(0.36 * S, L.gunwaleY + 0.08 * S, L.cockpitFrontZ + 0.34 * S);
    chassisPivot.add(ropeCoil);

    // Starboard (-X): Frosted rescue lifebuoy ring + stowed wafer oar
    const buoyX = -L.halfBeam - 0.045 * S;
    const buoyY = L.gunwaleY - 0.16 * S;
    const buoyZ = 0.24 * S;
    const buoyRing = makeMesh('stbd_lifebuoy_ring', new THREE.TorusGeometry(L.rBuoy, 0.052 * S, 10, 20), matCream);
    buoyRing.rotation.y = Math.PI * 0.5;
    buoyRing.position.set(buoyX, buoyY, buoyZ);
    chassisPivot.add(buoyRing);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const stripe = makeMesh(`lifebuoy_stripe_${i + 1}`, new THREE.TorusGeometry(0.058 * S, 0.016 * S, 6, 12), matCloth);
        stripe.position.set(buoyX, buoyY + Math.sin(ang) * L.rBuoy, buoyZ + Math.cos(ang) * L.rBuoy);
        stripe.rotation.x = ang;
        chassisPivot.add(stripe);
    }
    makeStrutBetween('lifebuoy_hook', [-L.halfBeam + 0.04 * S, buoyY + L.rBuoy * 0.65, buoyZ], [buoyX, buoyY + L.rBuoy * 0.65, buoyZ], 0.02 * S, matBrass, { parent: chassisPivot });

    // Stowed starboard oar
    const oarX = -L.halfBeam + 0.02 * S;
    const oarShaft = makeMesh('stbd_oar_shaft', makeLatheProfile([[0, -0.75 * S], [0.022 * S, -0.75 * S], [0.024 * S, 0.65 * S], [0, 0.66 * S]], 8), matWood);
    oarShaft.rotation.x = Math.PI * 0.5;
    oarShaft.position.set(oarX, L.gunwaleY + 0.075 * S, -0.10 * S);
    const oarBlade = makeMesh('stbd_oar_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.13 * S, 0.44 * S, 0.008 * S, 1, 2.4)), matWaferDark);
    oarBlade.position.set(oarX, L.gunwaleY + 0.075 * S, -0.84 * S);
    chassisPivot.add(oarShaft, oarBlade);

    // Port & Starboard navigation bow lamps + stern transom lamp + bollards
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const navHousing = makeMesh(`nav_lamp_housing_${tag}`, makeRoundedBox(0.075 * S, 0.08 * S, 0.11 * S, 0.016 * S, 1, 2.5), matBrass);
        navHousing.position.set(sgn * (L.halfBeam * 0.62), L.gunwaleY + 0.13 * S, L.halfL - 0.62 * S);
        const navLens = makeMesh(`nav_lamp_lens_${tag}`, makeRoundedBox(0.048 * S, 0.05 * S, 0.03 * S, 0.01 * S, 1, 2.5), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * (L.halfBeam * 0.62), L.gunwaleY + 0.13 * S, L.halfL - 0.56 * S);
        const bollard = makeMesh(`stern_bollard_${tag}`, makeLatheProfile([[0, 0], [0.052 * S, 0], [0.036 * S, 0.06 * S], [0.056 * S, 0.095 * S], [0, 0.105 * S]], 10), matBrass);
        bollard.position.set(sgn * (L.halfBeam * 0.56), L.gunwaleY + 0.06 * S, -L.halfL + 0.16 * S);
        chassisPivot.add(navHousing, navLens, bollard);
    }

    const sternLanternPost = makeMesh('stern_lantern_post', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.024 * S, 0.34 * S], [0, 0.35 * S]], 8), matBrass);
    sternLanternPost.position.set(-L.halfBeam * 0.34, L.gunwaleY + 0.06 * S, -L.halfL + 0.10 * S);
    const sternLanternGlow = makeMesh('stern_lantern_glow', makeLatheProfile([[0, 0], [0.048 * S, 0.02 * S], [0.052 * S, 0.07 * S], [0, 0.10 * S]], 10), matLanternGlow, false);
    sternLanternGlow.position.set(-L.halfBeam * 0.34, L.gunwaleY + 0.40 * S, -L.halfL + 0.10 * S);
    chassisPivot.add(sternLanternPost, sternLanternGlow);

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.floorY + 0.42 * S, helmSeatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0, L.floorY + 0.39 * S, frontSeatZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('bow_lantern_fx', chassisPivot, [lanX, lanY, lanZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(hullMesh, { name: 'col_wafer_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_paddlewheels', type: 'box', parentNode: chassisPivot,
        center: [0, L.paddleY, L.paddleZ], halfExtents: [L.paddleX + 0.18 * S, L.rPaddle + 0.08 * S, L.rPaddle + 0.08 * S],
        layer: 'vehicle'
    });
    if (L.hasSailRig) {
        addCollider({
            name: 'col_sail_rig', type: 'box', parentNode: chassisPivot,
            center: [0, L.floorY + L.mastH * 0.55, L.mastZ + 0.06 * S],
            halfExtents: [0.84 * S, L.mastH * 0.48, 0.24 * S], layer: 'vehicle'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rPaddle.toFixed(4)),
            wheelbase: Number((L.length * 0.62).toFixed(4)),
            hullLength: Number(L.length.toFixed(4)),
            hullBeam: Number(L.beam.toFixed(4))
        }
    });
}