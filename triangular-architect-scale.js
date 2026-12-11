// Asset: triangular_architect_scale | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted 3-flute architectural drafting scale with 6 beveled graduation faces, color-coded grooves,
// optional optical sliding cursor (prismatic slide), and studio drafting cradle with 512px spec plaque.

export const meta = {
    id: 'triangular_architect_scale',
    name: 'Triangular Architect Scale',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'precision_instrument', 'architectural_drafting'],
    sceneTags: ['architect', 'scale', 'ruler', 'drafting', 'precision', 'science', 'edu', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'anodized_silver', options: ['anodized_silver', 'studio_obsidian', 'architect_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rulerLength: { type: 'number', group: 'proportion', default: 1.24, min: 0.96, max: 1.48, step: 0.13 },
        hasCradleStand: { type: 'boolean', group: 'structure', default: true },
        hasSlidingCursor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Anodized Studio Scale',
            values: { colorway: 'anodized_silver', accentColor: '', rulerLength: 1.24, hasCradleStand: true, hasSlidingCursor: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Field Scale',
            values: { colorway: 'studio_obsidian', accentColor: '', rulerLength: 0.96, hasCradleStand: false, hasSlidingCursor: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Master Brass Drafting Set',
            values: { colorway: 'architect_brass', accentColor: '', rulerLength: 1.48, hasCradleStand: true, hasSlidingCursor: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Drafting Desk',
            values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', rulerLength: 1.24, hasCradleStand: true, hasSlidingCursor: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Classic Brass Cradle',
            values: { colorway: 'architect_brass', accentColor: '#FF9E2C', rulerLength: 1.24, hasCradleStand: true, hasSlidingCursor: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['drafting_compass_divider', 'adjustable_set_square', 'brass_protractor_gauge', 'architect_blueprint_tube'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['anodized_silver', 'studio_obsidian', 'architect_brass'], 'anodized_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rulerLength = clamp(options.rulerLength, 0.96, 1.48, 1.24);
    const hasCradleStand = options.hasCradleStand !== undefined ? Boolean(options.hasCradleStand) : true;
    const hasSlidingCursor = options.hasSlidingCursor !== undefined ? Boolean(options.hasSlidingCursor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, rulerLength, hasCradleStand, hasSlidingCursor, nightMode, scale: S });

    const PALETTES = {
        anodized_silver: {
            body: '#CFD8E2', hardware: '#D4A24C', cap: '#3A414A', plinth: '#2A303A',
            fluteA: '#C93B4B', fluteB: '#2F6FD6', fluteC: '#3B8C5A',
            plateBg: '#F4F7FA', ink: '#18202C', glow: '#00E5FF'
        },
        studio_obsidian: {
            body: '#353C47', hardware: '#B8C4D0', cap: '#1F242C', plinth: '#232730',
            fluteA: '#FF5A5F', fluteB: '#00B4D8', fluteC: '#F4A261',
            plateBg: '#232832', ink: '#EDF2F8', glow: '#00E5FF'
        },
        architect_brass: {
            body: '#D4A24C', hardware: '#525964', cap: '#4B3624', plinth: '#6E4726',
            fluteA: '#8E2A36', fluteB: '#2A5C45', fluteC: '#264673',
            plateBg: '#FFF6E5', ink: '#2B1F14', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.anodized_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rOuter = 0.132 * S;
    const plinthH = hasCradleStand ? 0.115 * S : 0;
    const cradleRise = hasCradleStand ? 0.125 * S : 0.012 * S;
    const scaleCenterY = plinthH + cradleRise + rOuter * 0.54;
    const bodyLen = rulerLength * S;
    const capDepth = 0.042 * S;

    const L = strictLayout({
        S,
        bodyLen,
        capDepth,
        rOuter,
        rFlute: rOuter * 0.41,
        rShoulder: rOuter * 0.69,
        rTip: rOuter * 0.94,
        rScrew: 0.013 * S,
        rDial: 0.044 * S,
        rLens: 0.042 * S,
        plinthW: bodyLen * 0.78,
        plinthH: 0.115 * S,
        plinthD: 0.36 * S,
        cradleSpan: bodyLen * 0.27,
        scaleCenterY,
        stripLen: bodyLen * 0.86,
        slideLimit: bodyLen * 0.32,
        cursorOffsetX: -bodyLen * 0.11
    });

    const matBody = makeMat('mat_scale_body', 'primary_surface', {
        color: pal.body, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matHardware = makeMat('mat_scale_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'knurled_grip'
    });
    const matCap = makeMat('mat_scale_cap', 'secondary_trim', {
        color: pal.cap, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.65
    });
    const matPlinth = makeMat('mat_scale_plinth', colorway === 'architect_brass' ? 'wood_natural' : 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04,
        microKind: colorway === 'architect_brass' ? 'wood' : 'rubber'
    });
    const matPad = makeMat('mat_scale_pad', 'secondary_trim', {
        color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matFluteA = makeMat('mat_flute_a', 'cloth_accent', { color: pal.fluteA, roughness: 0.36, metalness: 0.28, hdrClearcoat: 0.45 });
    const matFluteB = makeMat('mat_flute_b', 'cloth_accent', { color: pal.fluteB, roughness: 0.36, metalness: 0.28, hdrClearcoat: 0.45 });
    const matFluteC = makeMat('mat_flute_c', 'cloth_accent', { color: pal.fluteC, roughness: 0.36, metalness: 0.28, hdrClearcoat: 0.45 });
    const matGlass = makeMat('mat_cursor_glass', 'glass_clear', {
        color: '#AEE8FF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.40, depthWrite: false, hdrClearcoat: 0.90
    });
    const matGlow = makeMat('mat_scale_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const makeGraduationDecal = (name, ratioText, maxTicks, bandHex) => makeCanvasDecal(name, (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plateBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = bandHex;
        ctx2d.fillRect(0, 0, w, 10);
        ctx2d.strokeStyle = pal.ink;
        ctx2d.fillStyle = pal.ink;
        const padX = 56;
        const usableW = w - padX * 2;
        const totalSub = maxTicks * 5;
        for (let i = 0; i <= totalSub; i++) {
            const x = padX + (usableW * i) / totalSub;
            const isMajor = i % 5 === 0;
            const tickH = isMajor ? h * 0.44 : h * 0.24;
            ctx2d.lineWidth = isMajor ? 3 : 1.5;
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x, h - tickH);
            ctx2d.stroke();
            if (isMajor) {
                const idx = i / 5;
                ctx2d.font = 'bold 20px sans-serif';
                ctx2d.textAlign = 'center';
                ctx2d.fillText(String(idx), x, h - tickH - 8, 36);
            }
        }
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText(ratioText, 12, 34, 48);
        ctx2d.textAlign = 'right';
        ctx2d.fillText('m', w - 12, 34, 34);
    }, { width: 512, height: 96, roughness: 0.34, metalness: 0.06, transparent: false });

    const matGrad100 = makeGraduationDecal('mat_grad_100', '1:100', 10, pal.fluteA);
    const matGrad50 = makeGraduationDecal('mat_grad_50', '1:50', 8, pal.fluteA);
    const matGrad20 = makeGraduationDecal('mat_grad_20', '1:20', 10, pal.fluteB);
    const matGrad75 = makeGraduationDecal('mat_grad_75', '1:75', 8, pal.fluteB);

    const matPlaque = makeCanvasDecal('mat_scale_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ARCHITECT SCALE', w * 0.5, h * 0.44, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('ISO 1:20 · 1:50 · 1:75 · 1:100', w * 0.5, h * 0.76, w - 48);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.anodized_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scale_body) matByName.mat_scale_body.color.set(p.body);
        if (matByName.mat_scale_hardware) matByName.mat_scale_hardware.color.set(p.hardware);
        if (matByName.mat_scale_cap) matByName.mat_scale_cap.color.set(p.cap);
        if (matByName.mat_scale_plinth) matByName.mat_scale_plinth.color.set(p.plinth);
        if (matByName.mat_flute_a) matByName.mat_flute_a.color.set(p.fluteA);
        if (matByName.mat_flute_b) matByName.mat_flute_b.color.set(p.fluteB);
        if (matByName.mat_flute_c) matByName.mat_flute_c.color.set(p.fluteC);
        if (matByName.mat_scale_glow) {
            matByName.mat_scale_glow.color.set(g);
            setDayEmissive(matByName.mat_scale_glow, g, 0.28);
            setNightEmissive(matByName.mat_scale_glow, g, 1.45);
        }
        if (matByName.mat_scale_plaque) {
            setDayEmissive(matByName.mat_scale_plaque, g, 0.24);
            setNightEmissive(matByName.mat_scale_plaque, g, 1.25);
        }
    });

    const buildFlutedTriPoints = (scaleRad) => {
        const pts = [];
        for (let i = 0; i < 3; i++) {
            const a = Math.PI * 0.5 + i * ((Math.PI * 2) / 3);
            const samples = [
                [a - 0.14, L.rTip * scaleRad],
                [a + 0.14, L.rTip * scaleRad],
                [a + 0.44, L.rShoulder * scaleRad],
                [a + 0.66, L.rFlute * 1.08 * scaleRad],
                [a + Math.PI / 3, L.rFlute * scaleRad],
                [a + ((Math.PI * 2) / 3 - 0.66), L.rFlute * 1.08 * scaleRad],
                [a + ((Math.PI * 2) / 3 - 0.44), L.rShoulder * scaleRad]
            ];
            for (const [ang, rad] of samples) {
                pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
            }
        }
        return pts;
    };

    const scaleGroup = markNamedPart(makeGroup('architect_scale_assembly'));
    scaleGroup.position.set(0, L.scaleCenterY, 0);
    animGroup.add(scaleGroup);

    const bodyGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(buildFlutedTriPoints(1.0), L.bodyLen, 0.008 * S, {
            axis: 'x', cornerRadius: 0.005 * S, cornerSegments: 2, bevelSegments: 3
        }),
        0.18
    );
    const scaleBody = markNamedPart(makeMesh('scale_fluted_body', bodyGeo, matBody));
    scaleGroup.add(scaleBody);

    const fluteSpecs = [
        { name: 'front', ang: Math.PI / 6, mat: matFluteA },
        { name: 'rear', ang: (Math.PI * 5) / 6, mat: matFluteB },
        { name: 'bottom', ang: (Math.PI * 3) / 2, mat: matFluteC }
    ];
    const fluteInlayGeo = makeRoundedBox(L.bodyLen * 0.94, 0.012 * S, 0.036 * S, 0.004 * S, 2, roleProfile.smoothness);
    const flutePipGeo = makeRoundedBox(0.028 * S, 0.014 * S, 0.020 * S, 0.004 * S, 2, 2.4);
    for (const fl of fluteSpecs) {
        const ny = Math.sin(fl.ang);
        const nz = Math.cos(fl.ang);
        const inlay = makeMesh(`scale_flute_inlay_${fl.name}`, fluteInlayGeo, fl.mat);
        inlay.position.set(0, ny * (L.rFlute + 0.003 * S), nz * (L.rFlute + 0.003 * S));
        inlay.rotation.x = Math.atan2(nz, ny);
        scaleGroup.add(inlay);

        const pip = makeMesh(`scale_flute_pip_${fl.name}`, flutePipGeo, matGlow, false);
        pip.position.set(-L.bodyLen * 0.42, ny * (L.rFlute + 0.006 * S), nz * (L.rFlute + 0.006 * S));
        pip.rotation.x = Math.atan2(nz, ny);
        scaleGroup.add(pip);
    }
    fluteInlayGeo.dispose();
    flutePipGeo.dispose();

    const bladeSpecs = [
        { name: 'front_upper', angA: Math.PI * 0.5 - 0.14, rA: L.rTip, angB: Math.PI * 0.5 - 0.44, rB: L.rShoulder, mat: matGrad100, isRear: false },
        { name: 'front_lower', angA: -Math.PI / 6 + 0.44, rA: L.rShoulder, angB: -Math.PI / 6 + 0.14, rB: L.rTip, mat: matGrad50, isRear: false },
        { name: 'rear_upper', angA: Math.PI * 0.5 + 0.44, rA: L.rShoulder, angB: Math.PI * 0.5 + 0.14, rB: L.rTip, mat: matGrad20, isRear: true },
        { name: 'rear_lower', angA: (Math.PI * 7) / 6 - 0.14, rA: L.rTip, angB: (Math.PI * 7) / 6 - 0.44, rB: L.rShoulder, mat: matGrad75, isRear: true }
    ];
    for (const bl of bladeSpecs) {
        const zA = Math.cos(bl.angA) * bl.rA;
        const yA = Math.sin(bl.angA) * bl.rA;
        const zB = Math.cos(bl.angB) * bl.rB;
        const yB = Math.sin(bl.angB) * bl.rB;
        const midZ = (zA + zB) * 0.5;
        const midY = (yA + yB) * 0.5;
        const dz = zB - zA;
        const dy = yB - yA;
        const bladeW = Math.hypot(dz, dy);
        let nZ = -dy / bladeW;
        let nY = dz / bladeW;
        if (nZ * midZ + nY * midY < 0) {
            nZ = -nZ;
            nY = -nY;
        }
        const plateGroup = makeGroup(`scale_blade_grp_${bl.name}`);
        plateGroup.position.set(0, midY + nY * 0.0025 * S, midZ + nZ * 0.0025 * S);
        plateGroup.rotation.order = 'YXZ';
        if (bl.isRear) {
            plateGroup.rotation.y = Math.PI;
            plateGroup.rotation.x = Math.atan2(-nY, -nZ);
        } else {
            plateGroup.rotation.x = Math.atan2(-nY, nZ);
        }
        scaleGroup.add(plateGroup);

        const plateH = bladeW * 0.86;
        const plateMesh = makeMesh(`scale_blade_plate_${bl.name}`, makeRoundedBox(L.stripLen, plateH, 0.007 * S, 0.002 * S, 2, 2.4), matBody);
        plateGroup.add(plateMesh);
        mountSurfaceDecal(`scale_grad_decal_${bl.name}`, plateMesh, bl.mat, [L.stripLen * 0.96, plateH * 0.86], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: plateGroup
        });
    }

    const capGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(buildFlutedTriPoints(1.045), L.capDepth, 0.007 * S, {
            axis: 'x', cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 3
        }),
        0.16
    );
    const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.012 * S, 6);
    screwGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'r' : 'l';
        const capX = sx * (L.bodyLen * 0.5 + L.capDepth * 0.42);
        const cap = markNamedPart(makeMesh(`scale_end_cap_${tag}`, capGeo, matCap));
        cap.position.set(capX, 0, 0);
        scaleGroup.add(cap);

        for (let i = 0; i < 3; i++) {
            const ang = Math.PI * 0.5 + i * ((Math.PI * 2) / 3);
            const screw = makeMesh(`scale_cap_screw_${tag}_${i + 1}`, screwGeo, matHardware);
            screw.position.set(
                capX + sx * (L.capDepth * 0.5 + 0.002 * S),
                Math.sin(ang) * (L.rOuter * 0.62),
                Math.cos(ang) * (L.rOuter * 0.62)
            );
            scaleGroup.add(screw);
        }
    }
    capGeo.dispose();
    screwGeo.dispose();

    const dialX = L.bodyLen * 0.5 + L.capDepth * 0.92;
    const dialPivot = markNamedPart(mountPivotAtLocal('calibration_dial_pivot', scaleGroup, [dialX, 0, 0], {
        role: 'calibration_dial', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const dialCollarGeo = makeLatheProfile([
        [0, 0], [L.rDial * 0.72, 0], [L.rDial * 0.78, 0.016 * S], [0, 0.016 * S]
    ], 16);
    dialCollarGeo.rotateZ(-Math.PI * 0.5);
    dialPivot.add(makeMesh('calibration_dial_collar', dialCollarGeo, matCap));

    const dialKnobGeo = makeLatheProfile([
        [0, 0.012 * S], [L.rDial * 0.85, 0.012 * S], [L.rDial, 0.022 * S],
        [L.rDial, 0.048 * S], [L.rDial * 0.76, 0.056 * S], [0, 0.056 * S]
    ], 18);
    dialKnobGeo.rotateZ(-Math.PI * 0.5);
    dialPivot.add(makeMesh('calibration_dial_knob', dialKnobGeo, matHardware));

    const dialPipGeo = makeLatheProfile([
        [0, 0.052 * S], [L.rDial * 0.34, 0.052 * S], [L.rDial * 0.30, 0.062 * S], [0, 0.062 * S]
    ], 12);
    dialPipGeo.rotateZ(-Math.PI * 0.5);
    dialPivot.add(makeMesh('calibration_dial_pip', dialPipGeo, matGlow, false));

    if (hasSlidingCursor) {
        const cursorPivot = markNamedPart(mountPivotAtLocal('cursor_pivot', scaleGroup, [0, 0, 0], {
            role: 'cursor_slide', kind: 'prismatic_slide', axes: ['x'], limitsMeters: { x: [-L.slideLimit, L.slideLimit] }, defaultOpenRatio: 0
        }));
        const cursorOff = makeOffsetGroup(cursorPivot, 'cursor_offset', [0, 0, 0], [L.cursorOffsetX, 0, 0]);

        const yokeProfile = buildFlutedTriPoints(1.09);
        const yokeHole = buildFlutedTriPoints(1.02).reverse();
        const yokeGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(yokeProfile, 0.092 * S, 0.005 * S, {
                axis: 'x', cornerRadius: 0.004 * S, cornerSegments: 2, bevelSegments: 2, holes: [yokeHole]
            }),
            0.16
        );
        cursorOff.add(makeMesh('cursor_yoke_collar', yokeGeo, matCap));

        const lensHolder = makeMesh('cursor_lens_bezel', makeRecessedPanel(0.115 * S, 0.066 * S, 0.028 * S, 0.012 * S, 0.014 * S, 0.004 * S), matHardware);
        lensHolder.position.set(0, L.rOuter * 0.50, L.rOuter * 0.72);
        lensHolder.rotation.x = -0.52;
        cursorOff.add(lensHolder);

        const lensGlass = makeMesh('cursor_optical_lens', makeRoundedBox(0.088 * S, 0.044 * S, 0.010 * S, 0.003 * S, 2, 2.4), matGlass, false);
        lensGlass.position.set(0, L.rOuter * 0.505, L.rOuter * 0.732);
        lensGlass.rotation.x = -0.52;
        cursorOff.add(lensGlass);

        const hairline = makeMesh('cursor_hairline_needle', makeRoundedBox(0.005 * S, 0.048 * S, 0.006 * S, 0.001 * S, 1, 2.0), matGlow, false);
        hairline.position.set(0, L.rOuter * 0.508, L.rOuter * 0.742);
        hairline.rotation.x = -0.52;
        cursorOff.add(hairline);

        const thumbScrewGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S],
            [0.026 * S, 0.022 * S], [0.026 * S, 0.040 * S], [0.020 * S, 0.045 * S], [0, 0.045 * S]
        ], 16);
        const thumbScrew = makeMesh('cursor_lock_thumbscrew', thumbScrewGeo, matHardware);
        thumbScrew.position.set(0, L.rOuter * 1.01, 0);
        cursorOff.add(thumbScrew);

        const cursorPip = makeMesh('cursor_index_led', makeRoundedBox(0.022 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.4), matGlow, false);
        cursorPip.position.set(0.042 * S, L.rOuter * 0.94, L.rOuter * 0.24);
        cursorOff.add(cursorPip);
    }

    let plinthMesh = null;
    if (hasCradleStand) {
        plinthMesh = markNamedPart(makeMesh('scale_cradle_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 3, roleProfile.smoothness), matPlinth));
        plinthMesh.position.set(0, L.plinthH * 0.5 + 0.014 * S, 0);
        animGroup.add(plinthMesh);

        const topTray = makeMesh('scale_plinth_tray', makeRecessedPanel(L.plinthW * 0.86, 0.028 * S, L.plinthD * 0.72, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }), matCap);
        topTray.position.set(0, L.plinthH + 0.008 * S, 0);
        animGroup.add(topTray);

        const footGeo = makeRoundedBox(0.085 * S, 0.024 * S, 0.085 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`scale_plinth_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHardware);
                foot.position.set(sx * (L.plinthW * 0.42), 0.012 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const cradleH = L.scaleCenterY - (L.plinthH + 0.006 * S);
        const riserPts = [
            [-0.125 * S, 0], [0.125 * S, 0],
            [0.112 * S, cradleH * 0.82], [0.068 * S, cradleH * 0.82],
            [0.036 * S, cradleH * 0.46], [-0.036 * S, cradleH * 0.46],
            [-0.068 * S, cradleH * 0.82], [-0.112 * S, cradleH * 0.82]
        ];
        const riserGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(riserPts, 0.044 * S, 0.006 * S, {
                axis: 'x', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 2
            }),
            0.14
        );
        const cushionGeo = makeRoundedBox(0.048 * S, 0.014 * S, 0.044 * S, 0.004 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'r' : 'l';
            const riser = markNamedPart(makeMesh(`scale_cradle_riser_${tag}`, riserGeo, matCap));
            riser.position.set(sx * L.cradleSpan, L.plinthH + 0.002 * S, 0);
            animGroup.add(riser);

            for (const sz of [-1, 1]) {
                const cushion = makeMesh(`scale_cradle_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, cushionGeo, matPad);
                cushion.position.set(sx * L.cradleSpan, L.plinthH + cradleH * 0.72, sz * 0.082 * S);
                animGroup.add(cushion);
            }
        }
        riserGeo.dispose();
        cushionGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh('scale_plaque_bezel', makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6), matHardware));
        mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('scale_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearBadge = makeMesh('scale_rear_calibration_plate', makeRoundedBox(0.24 * S, 0.056 * S, 0.020 * S, 0.006 * S, 2, 2.4), matHardware);
        mountOnBounds(rearBadge, plinthMesh, '-z', 0.008 * S, [0, 0, 0], animGroup);

        const dowelGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.022 * S, 10);
        dowelGeo.rotateX(Math.PI * 0.5);
        for (const sx of [-1, 1]) {
            const dowel = makeMesh(`scale_rear_dowel_${sx > 0 ? 'r' : 'l'}`, dowelGeo, matHardware);
            dowel.position.set(sx * 0.16 * S, L.plinthH * 0.5 + 0.014 * S, -L.plinthD * 0.5 - 0.004 * S);
            animGroup.add(dowel);
        }
        dowelGeo.dispose();
    } else {
        const padGeo = makeRoundedBox(0.072 * S, 0.016 * S, 0.038 * S, 0.005 * S, 2, 2.4);
        const lobeY = L.scaleCenterY - L.rOuter * 0.50;
        const lobeZ = L.rOuter * 0.80;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pad = makeMesh(`scale_bumper_pad_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matPad);
                pad.position.set(sx * (L.bodyLen * 0.34), lobeY - 0.004 * S, sz * lobeZ);
                animGroup.add(pad);
            }
        }
        padGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.scaleCenterY + L.rOuter + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(scaleGroup, { name: 'col_scale_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (plinthMesh) {
        addAutoCollider(plinthMesh, { name: 'col_cradle_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}