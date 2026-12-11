// Asset: banjo_five_string | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Five-string bluegrass/folk banjo with resonator/open-back toggle, 5th-string drone peg, and A-frame stage stand.

export const meta = {
    id: 'banjo_five_string',
    name: 'Five-String Banjo',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'showcase_display'],
    sceneTags: ['banjo', 'instrument', 'music', 'stage', 'folk', 'bluegrass', 'acoustic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 34, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_maple', options: ['amber_maple', 'sunburst_mahogany', 'ebony_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasResonator: { type: 'boolean', group: 'structure', default: true },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Maple Bluegrass', values: { colorway: 'amber_maple', accentColor: '', neckLength: 1.0, hasResonator: true, hasStageStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Parlor Open-Back', values: { colorway: 'amber_maple', accentColor: '', neckLength: 0.85, hasResonator: false, hasStageStand: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Concert Long-Neck', values: { colorway: 'sunburst_mahogany', accentColor: '', neckLength: 1.15, hasResonator: true, hasStageStand: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Stage Spotlight Night', values: { colorway: 'ebony_chrome', accentColor: '#00E5FF', neckLength: 1.0, hasResonator: true, hasStageStand: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clawhammer Folk Stand', values: { colorway: 'sunburst_mahogany', accentColor: '#FF9E2C', neckLength: 1.0, hasResonator: false, hasStageStand: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['acoustic_guitar_dreadnought', 'stage_microphone_vintage', 'tube_guitar_amplifier', 'folding_music_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_maple', 'sunburst_mahogany', 'ebony_chrome'], 'amber_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.85, 1.15, 1.0);
    const hasResonator = options.hasResonator !== undefined ? Boolean(options.hasResonator) : true;
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, neckLength, hasResonator, hasStageStand, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amber_maple: {
            wood: '#B87338', woodDark: '#6B3E1E', fretboard: '#332219',
            head: '#F5EAD6', hardware: '#D4A24C', pearl: '#FFF7E8',
            stand: '#2A2F38', rubber: '#1F232A', glow: '#FF9E2C', ink: '#5C391E'
        },
        sunburst_mahogany: {
            wood: '#7E341E', woodDark: '#471B10', fretboard: '#251814',
            head: '#F2E5CE', hardware: '#C89B4B', pearl: '#F7EFE0',
            stand: '#282C34', rubber: '#1B1E24', glow: '#FFB84D', ink: '#421C10'
        },
        ebony_chrome: {
            wood: '#2E323B', woodDark: '#1C1F26', fretboard: '#1A1C22',
            head: '#EAEFF4', hardware: '#C2CDD8', pearl: '#F4F8FC',
            stand: '#20242C', rubber: '#16191F', glow: '#00E5FF', ink: '#2B3A4A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPot: 0.168 * S,
        rPotInner: 0.148 * S,
        rRes: 0.190 * S,
        potD: 0.068 * S,
        resD: 0.036 * S,
        potCenterY: (hasStageStand ? 0.255 : 0.176) * S,
        neckLen: 0.455 * neckLength * S,
        neckWBase: 0.048 * S,
        neckWTop: 0.036 * S,
        neckD: 0.022 * S,
        fbThick: 0.007 * S,
        headLen: 0.155 * S,
        headW: 0.072 * S,
        headThick: 0.016 * S,
        headTiltX: -0.14,
        hookCount: 16,
        fretCount: 14,
        bridgeYOffset: -0.056 * S,
        bridgeH: 0.017 * S,
        standSpreadX: 0.195 * S,
        standRearZ: -0.220 * S,
        standFrontZ: 0.115 * S,
        standTopY: 0.345 * S
    });

    const matWood = makeMat('mat_banjo_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.52, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_banjo_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.62, metalness: 0.02, microKind: 'wood'
    });
    const matFretboard = makeMat('mat_banjo_fretboard', 'wood_natural', {
        color: pal.fretboard, roughness: 0.68, metalness: 0.02, microKind: 'wood'
    });
    const matHead = makeMat('mat_banjo_head', 'primary_surface', {
        color: pal.head, roughness: 0.62, metalness: 0.02, microKind: 'cloth'
    });
    const matHardware = makeMat('mat_banjo_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matPearl = makeMat('mat_banjo_pearl', 'secondary_trim', {
        color: pal.pearl, roughness: 0.28, metalness: 0.14
    });
    const matStand = makeMat('mat_banjo_stand', 'metal_hardware', {
        color: pal.stand, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matRubber = makeMat('mat_banjo_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_banjo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalHeadMat = makeCanvasDecal('decal_banjo_head_rosette', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.globalAlpha = 0.28;
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = pal.ink;
            ctx.fill();
        }
        ctx.globalAlpha = 0.42;
        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('OPENPOLY', cx, cy - r * 0.42, w * 0.52);
        ctx.font = 'italic 20px Georgia, serif';
        ctx.fillText('No. 5 Mastertone', cx, cy - r * 0.30, w * 0.52);
        ctx.globalAlpha = 0.22;
        ctx.beginPath();
        ctx.moveTo(cx - 46, cy - r * 0.22);
        ctx.lineTo(cx + 46, cy - r * 0.22);
        ctx.stroke();
    }, { size: 512, roughness: 0.62, clipCircle: true, transparent: true });

    const decalResBackMat = makeCanvasDecal('decal_banjo_resonator_inlay', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8C688';
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#FFF3D6';
        ctx.lineWidth = 2;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.14, cy + Math.sin(a) * r * 0.14);
            ctx.lineTo(cx + Math.cos(a) * r * 0.32, cy + Math.sin(a) * r * 0.32);
            ctx.stroke();
        }
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2); ctx.stroke();
    }, { size: 512, roughness: 0.44, clipCircle: true, transparent: true });

    const decalCrestMat = makeCanvasDecal('decal_banjo_headstock_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F5E4B8';
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.12);
        ctx.lineTo(w * 0.72, h * 0.36);
        ctx.lineTo(w * 0.5, h * 0.62);
        ctx.lineTo(w * 0.28, h * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFF6DF';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('V-STRING', w * 0.5, h * 0.84, w * 0.82);
    }, { size: 256, roughness: 0.32, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_banjo_wood) matByName.mat_banjo_wood.color.set(p.wood);
        if (matByName.mat_banjo_wood_dark) matByName.mat_banjo_wood_dark.color.set(p.woodDark);
        if (matByName.mat_banjo_fretboard) matByName.mat_banjo_fretboard.color.set(p.fretboard);
        if (matByName.mat_banjo_head) matByName.mat_banjo_head.color.set(p.head);
        if (matByName.mat_banjo_hardware) matByName.mat_banjo_hardware.color.set(p.hardware);
        if (matByName.mat_banjo_pearl) matByName.mat_banjo_pearl.color.set(p.pearl);
        if (matByName.mat_banjo_stand) matByName.mat_banjo_stand.color.set(p.stand);
        if (matByName.mat_banjo_glow) {
            matByName.mat_banjo_glow.color.set(g);
            setDayEmissive(matByName.mat_banjo_glow, g, 0.18);
            setNightEmissive(matByName.mat_banjo_glow, g, 1.45);
        }
    });

    const banjoGroup = makeGroup('banjo_instrument_group');
    animGroup.add(banjoGroup);

    const potFrontZ = L.potD * 0.5;
    const potBackZ = -L.potD * 0.5;
    const headSurfaceZ = potFrontZ - 0.005 * S;

    // 1. Pot Rim (Hollow hardwood shell, rotated so lathe +Y faces +Z)
    const rimProfile = [
        [L.rPotInner, potBackZ],
        [L.rPot, potBackZ],
        [L.rPot + 0.003 * S, potBackZ + 0.006 * S],
        [L.rPot + 0.003 * S, potFrontZ - 0.006 * S],
        [L.rPot, potFrontZ],
        [L.rPotInner, potFrontZ],
        [L.rPotInner, potBackZ]
    ];
    const rimGeo = makeLatheProfile(rimProfile, 32, null, 28);
    const rimMesh = markNamedPart(makeMesh('banjo_pot_rim', rimGeo, matWood));
    rimMesh.rotation.x = Math.PI * 0.5;
    rimMesh.position.set(0, L.potCenterY, 0);
    banjoGroup.add(rimMesh);
    rimGeo.dispose();

    // 2. Stepped Tension Hoop (+Z front perimeter)
    const hoopProfile = [
        [L.rPotInner - 0.002 * S, potFrontZ - 0.012 * S],
        [L.rPot + 0.009 * S, potFrontZ - 0.012 * S],
        [L.rPot + 0.011 * S, potFrontZ + 0.006 * S],
        [L.rPotInner + 0.003 * S, potFrontZ + 0.006 * S],
        [L.rPotInner - 0.002 * S, potFrontZ - 0.003 * S],
        [L.rPotInner - 0.002 * S, potFrontZ - 0.012 * S]
    ];
    const hoopGeo = makeLatheProfile(hoopProfile, 32, null, 25);
    const hoopMesh = markNamedPart(makeMesh('banjo_tension_hoop', hoopGeo, matHardware));
    hoopMesh.rotation.x = Math.PI * 0.5;
    hoopMesh.position.set(0, L.potCenterY, 0);
    banjoGroup.add(hoopMesh);
    hoopGeo.dispose();

    // 3. Frosted Vellum Drumhead + Rosette Decal
    const headProfile = [
        [0, headSurfaceZ - 0.010 * S],
        [L.rPotInner + 0.003 * S, headSurfaceZ - 0.010 * S],
        [L.rPotInner + 0.003 * S, headSurfaceZ],
        [0, headSurfaceZ]
    ];
    const headGeo = makeLatheProfile(headProfile, 32);
    const drumheadMesh = markNamedPart(makeMesh('banjo_drumhead', headGeo, matHead));
    drumheadMesh.rotation.x = Math.PI * 0.5;
    drumheadMesh.position.set(0, L.potCenterY, 0);
    banjoGroup.add(drumheadMesh);
    headGeo.dispose();

    mountSurfaceDecal('banjo_head_rosette', drumheadMesh, decalHeadMat, [L.rPotInner * 1.78, L.rPotInner * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004, parent: banjoGroup
    });

    // 4. Tension Brackets (Shoes + J-Hooks + Hex Nuts around rim)
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.012 * S, 0.016 * S, 0.0025 * S, 1, 2.4));
    const nutGeo = makeLatheProfile([[0, -0.008 * S], [0.0045 * S, -0.008 * S], [0.0045 * S, 0.008 * S], [0, 0.008 * S]], 6);
    const rHookRing = L.rPot + 0.010 * S;
    for (let i = 0; i < L.hookCount; i++) {
        const ang = ((i + 0.5) / L.hookCount) * Math.PI * 2;
        const hx = Math.cos(ang) * rHookRing;
        const hy = L.potCenterY + Math.sin(ang) * rHookRing;
        if (Math.abs(hx) < L.neckWBase * 0.65 && hy > L.potCenterY + L.rPot * 0.85) continue;

        const shoe = makeMesh(`banjo_bracket_shoe_${i}`, shoeGeo, matHardware);
        shoe.position.set(Math.cos(ang) * (L.rPot + 0.004 * S), L.potCenterY + Math.sin(ang) * (L.rPot + 0.004 * S), 0);
        shoe.rotation.z = ang;
        banjoGroup.add(shoe);

        makeStrutBetween(`banjo_j_hook_${i}`, [hx, hy, potFrontZ + 0.002 * S], [hx, hy, potBackZ - 0.004 * S], 0.0022 * S, matHardware, {
            parent: banjoGroup, radialSeg: 6, embed: 0.002 * S
        });

        const nut = makeMesh(`banjo_hook_nut_${i}`, nutGeo, matHardware);
        nut.rotation.x = Math.PI * 0.5;
        nut.position.set(hx, hy, potBackZ - 0.008 * S);
        banjoGroup.add(nut);
    }
    shoeGeo.dispose();
    nutGeo.dispose();

    // 5. Resonator Back (Bluegrass) OR Open-Back Interior Dowel & Coordinator Rod (Clawhammer)
    if (hasResonator) {
        const flangeProfile = [
            [L.rPot + 0.001 * S, potBackZ + 0.008 * S],
            [L.rRes - 0.003 * S, potBackZ + 0.008 * S],
            [L.rRes - 0.003 * S, potBackZ - 0.002 * S],
            [L.rPot + 0.001 * S, potBackZ - 0.002 * S],
            [L.rPot + 0.001 * S, potBackZ + 0.008 * S]
        ];
        const flangeGeo = makeLatheProfile(flangeProfile, 32, null, 25);
        const flangeMesh = markNamedPart(makeMesh('banjo_resonator_flange', flangeGeo, matHardware));
        flangeMesh.rotation.x = Math.PI * 0.5;
        flangeMesh.position.set(0, L.potCenterY, 0);
        banjoGroup.add(flangeMesh);
        flangeGeo.dispose();

        const resProfile = [
            [0, potBackZ - L.resD],
            [L.rRes * 0.72, potBackZ - L.resD + 0.002 * S],
            [L.rRes * 0.94, potBackZ - L.resD + 0.011 * S],
            [L.rRes, potBackZ - 0.004 * S],
            [L.rRes, potBackZ + 0.004 * S],
            [L.rPot + 0.006 * S, potBackZ + 0.004 * S],
            [L.rPot + 0.006 * S, potBackZ - 0.006 * S],
            [0, potBackZ - 0.012 * S]
        ];
        const resGeo = makeLatheProfile(resProfile, 32, null, 30);
        const resMesh = markNamedPart(makeMesh('banjo_resonator_back', resGeo, matWoodDark));
        resMesh.rotation.x = Math.PI * 0.5;
        resMesh.position.set(0, L.potCenterY, 0);
        banjoGroup.add(resMesh);
        resGeo.dispose();

        mountSurfaceDecal('banjo_resonator_inlay', resMesh, decalResBackMat, [L.rRes * 1.48, L.rRes * 1.48], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: banjoGroup
        });

        const screwGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.010 * S], [0, 0.010 * S]], 10);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const sc = makeMesh(`banjo_res_thumbscrew_${i}`, screwGeo, matHardware);
            sc.position.set(Math.cos(a) * (L.rRes - 0.002 * S), L.potCenterY + Math.sin(a) * (L.rRes - 0.002 * S), potBackZ - 0.008 * S);
            sc.rotation.z = a - Math.PI * 0.5;
            banjoGroup.add(sc);
        }
        screwGeo.dispose();
    } else {
        // Open-back wooden dowel stick + brass coordinator rod + interior tone ring
        const dowel = markNamedPart(makeMesh('banjo_openback_dowel', makeRoundedBox(0.022 * S, L.rPotInner * 2.02, 0.020 * S, 0.004 * S, 1, 2.4), matWoodDark));
        dowel.position.set(0, L.potCenterY, -0.004 * S);
        banjoGroup.add(dowel);

        makeStrutBetween('banjo_coordinator_rod', [0, L.potCenterY + L.rPotInner, -0.022 * S], [0, L.potCenterY - L.rPotInner, -0.022 * S], 0.0038 * S, matHardware, {
            parent: banjoGroup, radialSeg: 8, embed: 0.008 * S
        });

        const endBolt = makeMesh('banjo_end_bolt', makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.016 * S], [0, 0.016 * S]], 8), matHardware);
        endBolt.position.set(0, L.potCenterY - L.rPot - 0.006 * S, -0.004 * S);
        banjoGroup.add(endBolt);
    }

    // 6. Curved Metallic Armrest (Viewer lower-right = +X for right-handed banjo facing +Z)
    const armPts = [];
    const armSteps = 10;
    const armA0 = -Math.PI * 0.36;
    const armA1 = Math.PI * 0.04;
    const rArmIn = L.rPot - 0.012 * S;
    const rArmOut = L.rPot + 0.017 * S;
    for (let i = 0; i <= armSteps; i++) {
        const a = armA0 + (i / armSteps) * (armA1 - armA0);
        armPts.push([Math.cos(a) * rArmOut, Math.sin(a) * rArmOut]);
    }
    for (let i = armSteps; i >= 0; i--) {
        const a = armA0 + (i / armSteps) * (armA1 - armA0);
        armPts.push([Math.cos(a) * rArmIn, Math.sin(a) * rArmIn]);
    }
    const armGeo = makeBeveledExtrude(armPts, 0.010 * S, 0.003 * S, { bevelSegments: 2 });
    const armrestMesh = markNamedPart(makeMesh('banjo_armrest', armGeo, matHardware));
    armrestMesh.position.set(0, L.potCenterY, potFrontZ + 0.010 * S);
    banjoGroup.add(armrestMesh);
    armGeo.dispose();

    // 7. Tailpiece & Arched 3-Footed Floating Bridge
    const tailY = L.potCenterY - L.rPot + 0.012 * S;
    const tailAnchor = markNamedPart(makeMesh('banjo_tailpiece_base', bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.052 * S, 0.014 * S, 0.004 * S, 2, 2.4)), matHardware));
    tailAnchor.position.set(0, tailY + 0.016 * S, headSurfaceZ + 0.014 * S);
    tailAnchor.rotation.x = -0.14;
    const tailMountBracket = makeMesh('banjo_tailpiece_bracket', makeRoundedBox(0.022 * S, 0.026 * S, 0.032 * S, 0.003 * S, 1, 2.5), matHardware);
    tailMountBracket.position.set(0, L.potCenterY - L.rPot - 0.002 * S, potFrontZ - 0.008 * S);
    banjoGroup.add(tailAnchor, tailMountBracket);

    const bridgeY = L.potCenterY + L.bridgeYOffset;
    const bridgeBase = markNamedPart(makeMesh('banjo_bridge_body', makeRoundedBox(0.064 * S, 0.008 * S, L.bridgeH, 0.002 * S, 1, 2.5), matWood));
    bridgeBase.position.set(0, bridgeY, headSurfaceZ + L.bridgeH * 0.5 - 0.001 * S);
    const bridgeCap = makeMesh('banjo_bridge_cap', makeRoundedBox(0.065 * S, 0.005 * S, 0.004 * S, 0.001 * S, 1, 2.5), matFretboard);
    bridgeCap.position.set(0, bridgeY, headSurfaceZ + L.bridgeH + 0.001 * S);
    banjoGroup.add(bridgeBase, bridgeCap);

    // 8. Sculpted Neck, Heel, Fretboard, Frets & Inlays
    const neckStartY = L.potCenterY + L.rPot - 0.012 * S;
    const neckEndY = neckStartY + L.neckLen;
    const neckCenterY = (neckStartY + neckEndY) * 0.5;
    const neckZ = potFrontZ - 0.009 * S;

    const heelMesh = markNamedPart(makeMesh('banjo_neck_heel', makeRoundedBox(L.neckWBase * 0.96, 0.056 * S, L.potD * 0.72, 0.010 * S, 2, 2.3), matWood));
    heelMesh.position.set(0, neckStartY + 0.012 * S, neckZ - L.potD * 0.28);
    const heelCap = makeMesh('banjo_heel_cap', makeRoundedBox(L.neckWBase * 0.92, 0.012 * S, 0.038 * S, 0.003 * S, 1, 2.4), matPearl);
    heelCap.position.set(0, neckStartY - 0.012 * S, neckZ - L.potD * 0.42);
    banjoGroup.add(heelMesh, heelCap);

    const neckShaft = markNamedPart(makeMesh('banjo_neck_shaft', makeRoundedBox(L.neckWBase, L.neckLen + 0.018 * S, L.neckD, 0.008 * S, 2, 2.2, L.neckWTop / L.neckWBase), matWood));
    neckShaft.position.set(0, neckCenterY, neckZ);
    banjoGroup.add(neckShaft);

    const fbZ = neckZ + L.neckD * 0.5 + L.fbThick * 0.35;
    const fretboard = markNamedPart(makeMesh('banjo_fretboard', makeRoundedBox(L.neckWBase + 0.004 * S, L.neckLen + 0.016 * S, L.fbThick, 0.002 * S, 1, 2.6, L.neckWTop / L.neckWBase), matFretboard));
    fretboard.position.set(0, neckCenterY, fbZ);
    banjoGroup.add(fretboard);

    const nutZ = fbZ + L.fbThick * 0.5 + 0.002 * S;
    const nutMesh = markNamedPart(makeMesh('banjo_nut', makeRoundedBox(L.neckWTop + 0.004 * S, 0.007 * S, 0.006 * S, 0.0015 * S, 1, 2.5), matPearl));
    nutMesh.position.set(0, neckEndY - 0.003 * S, nutZ);
    banjoGroup.add(nutMesh);

    const fretWireGeo = makeRoundedBox(1.0, 0.0028 * S, 0.0032 * S, 0.0008 * S, 1, 2.4);
    const inlayGeo = makeRoundedBox(0.008 * S, 0.008 * S, 0.0024 * S, 0.0012 * S, 1, 2.4);
    const inlayFrets = new Set([3, 5, 7, 10, 12]);
    let fifthFretY = neckStartY + L.neckLen * 0.62;

    for (let f = 1; f <= L.fretCount; f++) {
        const frac = 1.0 - Math.pow(0.935, f);
        const fy = neckEndY - 0.012 * S - frac * (L.neckLen - 0.032 * S);
        const t = (fy - neckStartY) / L.neckLen;
        const fw = (L.neckWBase + (L.neckWTop - L.neckWBase) * t) + 0.003 * S;
        if (f === 5) fifthFretY = fy;

        const wire = makeMesh(`banjo_fret_${f}`, fretWireGeo, matHardware);
        wire.scale.x = fw;
        wire.position.set(0, fy, fbZ + L.fbThick * 0.5 + 0.0008 * S);
        banjoGroup.add(wire);

        if (inlayFrets.has(f)) {
            const inlay = makeMesh(`banjo_inlay_${f}`, inlayGeo, matGlow, false);
            inlay.position.set(0, fy + 0.012 * S, fbZ + L.fbThick * 0.5 + 0.0012 * S);
            inlay.rotation.z = Math.PI * 0.25;
            banjoGroup.add(inlay);
        }
    }
    fretWireGeo.dispose();
    inlayGeo.dispose();

    // 9. Signature 5th-String Geared Side Tuner Peg (at 5th fret on viewer-left = -X!)
    const fifthT = (fifthFretY - neckStartY) / L.neckLen;
    const fifthHalfW = (L.neckWBase + (L.neckWTop - L.neckWBase) * fifthT) * 0.5;
    const peg5Housing = markNamedPart(makeMesh('banjo_fifth_tuner_housing', makeLatheProfile([[0, 0], [0.0065 * S, 0], [0.0055 * S, 0.022 * S], [0, 0.022 * S]], 10), matHardware));
    peg5Housing.rotation.z = Math.PI * 0.5;
    peg5Housing.position.set(-fifthHalfW + 0.002 * S, fifthFretY, neckZ + 0.002 * S);
    const peg5Button = markNamedPart(makeMesh('banjo_fifth_tuner_button', makeRoundedBox(0.016 * S, 0.012 * S, 0.022 * S, 0.004 * S, 2, 2.3), matPearl));
    peg5Button.position.set(-fifthHalfW - 0.024 * S, fifthFretY, neckZ + 0.002 * S);
    const peg5Pip = makeMesh('banjo_fifth_pip', makeRoundedBox(0.004 * S, 0.005 * S, 0.005 * S, 0.001 * S, 1, 2.4), matPearl);
    peg5Pip.position.set(-fifthHalfW + 0.002 * S, fifthFretY + 0.004 * S, fbZ + L.fbThick * 0.5 + 0.002 * S);
    banjoGroup.add(peg5Housing, peg5Button, peg5Pip);

    // 10. Fiddle-Cut Headstock + 4 Planetary Tuning Pegs
    const headstockGroup = makeGroup('banjo_headstock_group');
    headstockGroup.position.set(0, neckEndY, neckZ + 0.003 * S);
    headstockGroup.rotation.x = L.headTiltX;
    banjoGroup.add(headstockGroup);

    const hw = L.headW * 0.5;
    const hl = L.headLen;
    const headPts = [
        [-L.neckWTop * 0.50, -0.006 * S],
        [L.neckWTop * 0.50, -0.006 * S],
        [hw * 0.88, hl * 0.20],
        [hw * 0.72, hl * 0.45],
        [hw * 1.00, hl * 0.74],
        [hw * 0.78, hl * 0.94],
        [hw * 0.30, hl * 0.92],
        [0, hl * 1.02],
        [-hw * 0.30, hl * 0.92],
        [-hw * 0.78, hl * 0.94],
        [-hw * 1.00, hl * 0.74],
        [-hw * 0.72, hl * 0.45],
        [-hw * 0.88, hl * 0.20]
    ];
    const headstockGeo = makeBeveledExtrude(headPts, L.headThick, 0.0035 * S, { bevelSegments: 2 });
    const headstockMesh = markNamedPart(makeMesh('banjo_headstock', headstockGeo, matWoodDark));
    headstockGroup.add(headstockMesh);
    headstockGeo.dispose();

    mountSurfaceDecal('banjo_headstock_crest', headstockMesh, decalCrestMat, [L.headW * 0.56, L.headLen * 0.54], {
        face: '+z', surfaceOffset: 0.004, offsetUV: [0, 0.010 * S], parent: headstockGroup
    });

    const postGeo = makeLatheProfile([[0, -0.018 * S], [0.006 * S, -0.018 * S], [0.006 * S, 0.008 * S], [0.0038 * S, 0.008 * S], [0.0038 * S, 0.022 * S], [0, 0.022 * S]], 10);
    const btnGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.008 * S, 0.0035 * S, 2, 2.3);
    const tunerSpecs = [
        { tag: 'l1', x: -hw * 0.54, y: hl * 0.30 },
        { tag: 'l2', x: -hw * 0.62, y: hl * 0.72 },
        { tag: 'r2', x: hw * 0.62, y: hl * 0.72 },
        { tag: 'r1', x: hw * 0.54, y: hl * 0.30 }
    ];
    const postWorldTip = [];
    for (const ts of tunerSpecs) {
        const post = markNamedPart(makeMesh(`banjo_tuner_post_${ts.tag}`, postGeo, matHardware));
        post.rotation.x = Math.PI * 0.5;
        post.position.set(ts.x, ts.y, 0);
        const btn = makeMesh(`banjo_tuner_btn_${ts.tag}`, btnGeo, matPearl);
        btn.position.set(ts.x, ts.y, -0.022 * S);
        btn.rotation.z = ts.x < 0 ? 0.25 : -0.25;
        headstockGroup.add(post, btn);

        const localZ = 0.017 * S;
        const c = Math.cos(L.headTiltX), s = Math.sin(L.headTiltX);
        postWorldTip.push([
            ts.x,
            neckEndY + ts.y * c - localZ * s,
            (neckZ + 0.003 * S) + ts.y * s + localZ * c
        ]);
    }
    postGeo.dispose();
    btnGeo.dispose();

    // 11. Five Tensioned Strings (Strings 1-4 full length + String 5 short drone to 5th-fret pip)
    const strTailZ = headSurfaceZ + 0.020 * S;
    const strBridgeZ = headSurfaceZ + L.bridgeH + 0.0035 * S;
    const strNutZ = nutZ + 0.0032 * S;
    const rString = 0.0014 * S;

    const bridgeXs = [-0.022 * S, -0.011 * S, 0.0, 0.011 * S, 0.022 * S];
    const tailXs = [-0.014 * S, -0.007 * S, 0.0, 0.007 * S, 0.014 * S];
    const nutXs = [-0.012 * S, -0.004 * S, 0.004 * S, 0.012 * S];

    for (let i = 0; i < 5; i++) {
        const pTail = [tailXs[i], tailY + 0.036 * S, strTailZ];
        const pBridge = [bridgeXs[i], bridgeY, strBridgeZ];
        makeStrutBetween(`banjo_string_low_${i + 1}`, pTail, pBridge, rString, matHardware, {
            parent: banjoGroup, radialSeg: 5, embed: 0.001 * S, shadow: false
        });
        if (i === 0) {
            // 5th string (drone): runs from leftmost bridge slot up to the 5th-fret pip & side peg
            const pPip = [-fifthHalfW + 0.002 * S, fifthFretY + 0.004 * S, fbZ + L.fbThick * 0.5 + 0.0045 * S];
            makeStrutBetween('banjo_string_drone_5', pBridge, pPip, rString, matHardware, {
                parent: banjoGroup, radialSeg: 5, embed: 0.001 * S, shadow: false
            });
        } else {
            const k = i - 1;
            const pNut = [nutXs[k], neckEndY - 0.003 * S, strNutZ];
            makeStrutBetween(`banjo_string_neck_${i + 1}`, pBridge, pNut, rString, matHardware, {
                parent: banjoGroup, radialSeg: 5, embed: 0.001 * S, shadow: false
            });
            makeStrutBetween(`banjo_string_head_${i + 1}`, pNut, postWorldTip[k], rString, matHardware, {
                parent: banjoGroup, radialSeg: 5, embed: 0.001 * S, shadow: false
            });
        }
    }

    // 12. Optional A-Frame Stage Stand (Structure Knob)
    if (hasStageStand) {
        const standGroup = makeGroup('banjo_stage_stand');
        animGroup.add(standGroup);

        const rTube = 0.011 * S;
        const topZ = potBackZ - (hasResonator ? L.resD + 0.014 * S : 0.020 * S);
        const footGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.015 * S, 0.022 * S], [0, 0.022 * S]], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fx = sgn * L.standSpreadX;
            const topX = sgn * 0.048 * S;
            // Front A-frame legs
            makeStrutBetween(`stand_leg_front_${tag}`, [fx, 0.014 * S, L.standFrontZ], [topX, L.standTopY, topZ], rTube, matStand, {
                parent: standGroup, embed: 0.008 * S
            });
            // Rear splayed legs
            makeStrutBetween(`stand_leg_rear_${tag}`, [fx * 0.88, 0.014 * S, L.standRearZ], [topX, L.standTopY, topZ], rTube * 0.92, matStand, {
                parent: standGroup, embed: 0.008 * S
            });
            // Side tie bar
            makeStrutBetween(`stand_tie_${tag}`, [fx * 0.96, 0.095 * S, L.standFrontZ * 0.65], [fx * 0.84, 0.095 * S, L.standRearZ * 0.68], rTube * 0.72, matStand, {
                parent: standGroup, embed: 0.008 * S
            });
            // Lower cradle arms supporting the banjo pot
            const armX = sgn * 0.105 * S;
            const cradleY = L.potCenterY - L.rPot + 0.028 * S;
            makeStrutBetween(`stand_cradle_arm_${tag}`, [armX * 1.18, cradleY + 0.012 * S, topZ + 0.010 * S], [armX, cradleY, potFrontZ + 0.024 * S], 0.012 * S, matRubber, {
                parent: standGroup, embed: 0.010 * S
            });
            const tipCap = makeMesh(`stand_cradle_tip_${tag}`, makeRoundedBox(0.024 * S, 0.036 * S, 0.020 * S, 0.007 * S, 2, 2.3), matRubber);
            tipCap.position.set(armX, cradleY + 0.012 * S, potFrontZ + 0.026 * S);
            standGroup.add(tipCap);

            // Rubber feet
            const fFront = makeMesh(`stand_foot_front_${tag}`, footGeo, matRubber);
            fFront.position.set(fx, 0, L.standFrontZ);
            const fRear = makeMesh(`stand_foot_rear_${tag}`, footGeo, matRubber);
            fRear.position.set(fx * 0.88, 0, L.standRearZ);
            standGroup.add(fFront, fRear);
        }
        footGeo.dispose();

        // Top backrest yoke & crossbar
        const yokeBar = markNamedPart(makeMesh('stand_backrest_pad', makeRoundedBox(0.135 * S, 0.040 * S, 0.032 * S, 0.010 * S, 2, 2.4), matRubber));
        yokeBar.position.set(0, L.standTopY, topZ + 0.006 * S);
        standGroup.add(yokeBar);

        makeStrutBetween('stand_rear_crossbar', [-L.standSpreadX * 0.65, 0.14 * S, L.standRearZ * 0.56], [L.standSpreadX * 0.65, 0.14 * S, L.standRearZ * 0.56], rTube * 0.78, matStand, {
            parent: standGroup, embed: 0.008 * S
        });
    }

    // 13. Standard Sockets & Analytical Colliders
    addSocket('grip', banjoGroup, [0, neckStartY + L.neckLen * 0.45, neckZ], [0, 0, 0], { provides: 'tool' });
    addSocket('pickup_center', banjoGroup, [0, L.potCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('tip_fx', banjoGroup, [0, bridgeY, strBridgeZ + 0.012 * S], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_banjo_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}