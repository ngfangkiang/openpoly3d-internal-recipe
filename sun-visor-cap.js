// Asset: sun_visor_cap | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'sun_visor_cap',
    name: 'Sun Visor Cap',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_head', 'cosmetic_hair_friendly'],
    sceneTags: ['hat', 'visor', 'sport', 'wearable', 'summer'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'retro_neon', options: ['retro_neon', 'pastel_breeze', 'tactical_shadow'] },
        visorLength: { type: 'number', group: 'proportion', default: 0.12, min: 0.08, max: 0.16, step: 0.01 },
        visorWidth: { type: 'number', group: 'proportion', default: 0.18, min: 0.15, max: 0.22, step: 0.01 },
        bandThickness: { type: 'number', group: 'proportion', default: 0.025, min: 0.015, max: 0.035, step: 0.005 },
        crownHeight: { type: 'number', group: 'proportion', default: 0.07, min: 0.04, max: 0.10, step: 0.01 },
        hasBackStrap: { type: 'boolean', group: 'structure', default: true },
        hasFrontDecal: { type: 'boolean', group: 'structure', default: true },
        visorTiltDeg: { type: 'number', group: 'state', default: -5.0, min: -15.0, max: 10.0, step: 2.5 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyber Runner Neon', values: { colorway: 'retro_neon', visorLength: 0.12, visorWidth: 0.18, bandThickness: 0.025, crownHeight: 0.07, hasBackStrap: true, hasFrontDecal: true, visorTiltDeg: -5.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sleek Mini Visor', values: { colorway: 'pastel_breeze', visorLength: 0.09, visorWidth: 0.16, bandThickness: 0.015, crownHeight: 0.05, hasBackStrap: false, hasFrontDecal: false, visorTiltDeg: -10.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Shield Pro', values: { colorway: 'tactical_shadow', visorLength: 0.15, visorWidth: 0.21, bandThickness: 0.030, crownHeight: 0.09, hasBackStrap: true, hasFrontDecal: true, visorTiltDeg: 0.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Glowing Tron Run', values: { colorway: 'retro_neon', visorLength: 0.13, visorWidth: 0.19, bandThickness: 0.025, crownHeight: 0.07, hasBackStrap: true, hasFrontDecal: true, visorTiltDeg: -5.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'High Tilt Casual', values: { colorway: 'pastel_breeze', visorLength: 0.11, visorWidth: 0.17, bandThickness: 0.020, crownHeight: 0.06, hasBackStrap: true, hasFrontDecal: false, visorTiltDeg: 8.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyber_punk_goggles', 'athletic_bandana', 'retro_sneakers', 'vinyl_tennis_racket'],
    trademarkNotice: 'OpenPoly3D license'
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeTaperedTube, makeFaceted, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset, mountSurfaceDecal, makeCanvasDecal
    } = K;

    const colorway = pick(options.colorway, ['retro_neon', 'pastel_breeze', 'tactical_shadow'], 'retro_neon');
    const vLen = clamp(options.visorLength, 0.08, 0.16, 0.12);
    const vWid = clamp(options.visorWidth, 0.15, 0.22, 0.18);
    const bThick = clamp(options.bandThickness, 0.015, 0.035, 0.025);
    const cHeight = clamp(options.crownHeight, 0.04, 0.10, 0.07);
    const hasBackStrap = options.hasBackStrap !== undefined ? Boolean(options.hasBackStrap) : true;
    const hasFrontDecal = options.hasFrontDecal !== undefined ? Boolean(options.hasFrontDecal) : true;
    const visorTiltDeg = clamp(options.visorTiltDeg, -15.0, 10.0, -5.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway, visorLength: vLen, visorWidth: vWid, bandThickness: bThick,
        crownHeight: cHeight, hasBackStrap, hasFrontDecal, visorTiltDeg, nightMode, scale: S
    });

    const PALETTES = {
        retro_neon: { main: '#3A414A', visor: '#FF3B6B', accent: '#00E5FF', trim: '#FFF6E5' },
        pastel_breeze: { main: '#FFF6E5', visor: '#8FD3F4', accent: '#FFF6E5', trim: '#E2C285' },
        tactical_shadow: { main: '#2E333B', visor: '#525964', accent: '#D4A24C', trim: '#3A414A' }
    };
    const pal = PALETTES[colorway] || PALETTES.retro_neon;

    const L = strictLayout({
        S,
        headRad: 0.10 * S,
        bandH: 0.038 * S,
        bandRadX: 0.098 * S,
        bandRadZ: 0.108 * S,
        visorY: 0.012 * S,
        tiltRad: (visorTiltDeg * Math.PI) / 180.0
    });

    // Materials Creation
    const matMain = makeMat('mat_visor_main', 'cloth_accent', { color: pal.main, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matVisor = makeMat('mat_visor_brim', 'glass_clear', { color: pal.visor, roughness: 0.15, metalness: 0.05, transparent: true, opacity: 0.85 });
    const matAccent = makeMat('mat_visor_accent', 'emissive_core', {
        color: pal.accent, roughness: 0.22, metalness: 0.40,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.5 : 0.1,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.1, nightEmissive: pal.accent, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matTrim = makeMat('mat_visor_trim', 'metal_hardware', { color: pal.trim, roughness: 0.30, metalness: 0.55 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.retro_neon;
        if (matByName.mat_visor_main) matByName.mat_visor_main.color.set(p.main);
        if (matByName.mat_visor_brim) matByName.mat_visor_brim.color.set(p.visor);
        if (matByName.mat_visor_trim) matByName.mat_visor_trim.color.set(p.trim);
        if (matByName.mat_visor_accent) {
            matByName.mat_visor_accent.color.set(p.accent);
            setDayEmissive(matByName.mat_visor_accent, p.accent, 0.1);
            setNightEmissive(matByName.mat_visor_accent, p.accent, 1.5);
        }
    });

    // Root cap assembly pivot (Centered at head top/origin region)
    const capRootPivot = markNamedPart(makeBonePivot('cap_root_pivot', animGroup, [0, 0, 0], {
        role: 'helmet_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 15], y: [-30, 30], z: [-15, 15] }
    }));

    // Visor Headband (Main band holding the visor)
    const bandGroup = makeOffsetGroup(capRootPivot, 'headband_offset', { pos: [0, 0.10 * S, 0] });
    
    // Front half-dome wrap
    const frontBandGeo = makeRoundedBox(L.bandRadX * 2.02, L.bandH, L.bandRadZ * 0.9, 0.008 * S, 3, 2.5);
    const frontBand = makeMesh('headband_front', frontBandGeo, matMain);
    frontBand.position.set(0, 0, 0.04 * S);
    bandGroup.add(frontBand);

    // Left and Right elastic temple plates
    const sideSegH = L.bandH * 0.9;
    const leftSide = makeMesh('headband_temple_l', makeRoundedBox(0.012 * S, sideSegH, L.bandRadZ * 1.1, 0.004 * S, 2, 2.2), matMain);
    leftSide.position.set(-L.bandRadX + 0.004 * S, 0, -0.01 * S);
    const rightSide = makeMesh('headband_temple_r', makeRoundedBox(0.012 * S, sideSegH, L.bandRadZ * 1.1, 0.004 * S, 2, 2.2), matMain);
    rightSide.position.set(L.bandRadX - 0.004 * S, 0, -0.01 * S);
    bandGroup.add(leftSide, rightSide);

    // Dynamic Visor Brim & Joint Offset
    const visorTiltPivot = makeBonePivot('visor_tilt_pivot', bandGroup, [0, L.visorY, L.bandRadZ - 0.02 * S], {
        role: 'visor_hinge', kind: 'skinned_bone', axes: ['x'], limitsDeg: { x: [-20, 20] }
    });
    visorTiltPivot.rotation.x = L.tiltRad;

    // Brim Base Plate
    const brimGeo = makeRoundedBox(vWid * S, 0.008 * S, vLen * S, 0.006 * S, 3, 2.4);
    const brimMesh = makeMesh('visor_brim_shield', brimGeo, matVisor);
    brimMesh.position.set(0, 0, vLen * 0.45 * S);
    visorTiltPivot.add(brimMesh);

    // Sporty Edge Trim / Guard
    const edgeTrimWidth = (vWid + 0.008) * S;
    const edgeTrimGeo = makeTaperedTube([
        [-edgeTrimWidth * 0.5, 0, 0.002 * S],
        [0, 0, vLen * 0.92 * S],
        [edgeTrimWidth * 0.5, 0, 0.002 * S]
    ], [0.006 * S, 0.008 * S, 0.006 * S], 10, 6, false);
    const edgeTrimMesh = makeMesh('visor_brim_trim', edgeTrimGeo, matTrim);
    visorTiltPivot.add(edgeTrimMesh);

    // Neon accent lining over headband front joint
    const lightLineGeo = makeRoundedBox(L.bandRadX * 1.6, 0.004 * S, 0.008 * S, 0.002 * S, 2, 2.0);
    const lightLine = makeMesh('visor_light_line', lightLineGeo, matAccent);
    lightLine.position.set(0, L.bandH * 0.5 - 0.002 * S, L.bandRadZ * 0.92);
    bandGroup.add(lightLine);

    // Back Strap (Option)
    if (hasBackStrap) {
        const backBandGeo = makeRoundedBox(L.bandRadX * 1.5, L.bandH * 0.72, 0.012 * S, 0.003 * S, 2, 2.0);
        const backBand = makeMesh('headband_back_strap', backBandGeo, matTrim);
        backBand.position.set(0, -0.002 * S, -L.bandRadZ + 0.01 * S);
        bandGroup.add(backBand);

        const claspGeo = makeRoundedBox(0.024 * S, L.bandH * 0.88, 0.008 * S, 0.002 * S, 2, 2.4);
        const clasp = makeMesh('headband_back_clasp', claspGeo, matAccent);
        clasp.position.set(0.04 * S, -0.002 * S, -L.bandRadZ + 0.006 * S);
        bandGroup.add(clasp);
    }

    // Decal UI / Logo (Option)
    if (hasFrontDecal) {
        const decalMat = makeCanvasDecal('canvas_logo', 256, 128, (ctx, w, h) => {
            ctx.fillStyle = pal.accent;
            ctx.beginPath();
            ctx.moveTo(w * 0.3, h * 0.8);
            ctx.lineTo(w * 0.5, h * 0.2);
            ctx.lineTo(w * 0.7, h * 0.8);
            ctx.lineTo(w * 0.6, h * 0.8);
            ctx.lineTo(w * 0.5, h * 0.45);
            ctx.lineTo(w * 0.4, h * 0.8);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = pal.trim;
            ctx.font = 'bold 24px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('POLY', w * 0.5, h * 0.95);
        }, { transparent: true });

        mountSurfaceDecal('front_logo_decal', frontBand, decalMat, [0.06 * S, 0.03 * S], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.005,
            conformToSurface: 'auto'
        });
    }

    // Attachment Sockets & Colliders
    addSocket('attach_root', capRootPivot, [0, 0, 0], [0, 0, 0], { provides: 'wearable_hair_accessory' });
    addCollider({ name: 'col_visor_front', type: 'box', parentNode: visorTiltPivot, center: [0, 0, vLen * 0.5 * S], halfExtents: [vWid * 0.5 * S, 0.02 * S, vLen * 0.52 * S], layer: 'equipment' });
    addCollider({ name: 'col_visor_head', type: 'sphere', parentNode: bandGroup, center: [0, 0, 0], radius: L.headRad, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            capCircumference: Number((L.headRad * 2 * Math.PI).toFixed(4)),
            visorFrontProjection: Number((vLen * S).toFixed(4)),
            weightGrams: 85
        }
    });
}